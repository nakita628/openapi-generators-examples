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

export function getAccountTypesKey() {
  return ['account_types'] as const
}

export function getAdminKey() {
  return ['admin'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getBanksKey() {
  return ['banks'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getCategorizeKey() {
  return ['categorize'] as const
}

export function getCertificateKey() {
  return ['certificate'] as const
}

export function getClientsKey() {
  return ['clients'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getConnectorsKey() {
  return ['connectors'] as const
}

export function getIncidentsKey() {
  return ['incidents'] as const
}

export function getInvoicingKey() {
  return ['invoicing'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getMonitoringKey() {
  return ['monitoring'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getPsd2RegistrationsKey() {
  return ['psd2-registrations'] as const
}

export function getPublickeyKey() {
  return ['publickey'] as const
}

export function getTestKey() {
  return ['test'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebauthKey() {
  return ['webauth'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getAccountTypesQueryKey(options?: Parameters<typeof client.account_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_types', '/account_types', keyArgs] as const
}

export function getAccountTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_types.get>>['error'], null>,
>(options?: Parameters<typeof client.account_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTypesQueryKey>
  >({
    queryKey: getAccountTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTypes<
  TData = Extract<Awaited<ReturnType<typeof client.account_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountTypes<
  TData = Extract<Awaited<ReturnType<typeof client.account_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountTypesIdAccountTypeQueryKey(
  params: Parameters<typeof client.account_types>[0],
  options?: Parameters<ReturnType<typeof client.account_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_types', '/account_types/{id_account_type}', params, keyArgs] as const
}

export function getAccountTypesIdAccountTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_types>[0],
  options?: Parameters<ReturnType<typeof client.account_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTypesIdAccountTypeQueryKey>
  >({
    queryKey: getAccountTypesIdAccountTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTypesIdAccountType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_types>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTypesIdAccountTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountTypesIdAccountTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountTypesIdAccountType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_types>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTypesIdAccountTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountTypesIdAccountTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminJwtMutationKey() {
  return ['admin', '/admin/jwt', 'POST'] as const
}

export function getPostAdminJwtMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.jwt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.jwt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.jwt.post>[0]
      options?: Parameters<typeof client.admin.jwt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminJwtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.jwt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminJwt<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.jwt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.jwt.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.jwt.post>[0]
          options?: Parameters<typeof client.admin.jwt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminJwtMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthInitMutationKey() {
  return ['auth', '/auth/init', 'POST'] as const
}

export function getPostAuthInitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.init.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.init.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.init.post>[0]
      options?: Parameters<typeof client.auth.init.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.init.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthInit<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.init.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.init.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.init.post>[0]
          options?: Parameters<typeof client.auth.init.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthInitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthJwtMutationKey() {
  return ['auth', '/auth/jwt', 'POST'] as const
}

export function getPostAuthJwtMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.jwt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.jwt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.jwt.post>[0]
      options?: Parameters<typeof client.auth.jwt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthJwtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.jwt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthJwt<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.jwt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.jwt.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.jwt.post>[0]
          options?: Parameters<typeof client.auth.jwt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthJwtMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthRenewMutationKey() {
  return ['auth', '/auth/renew', 'POST'] as const
}

export function getPostAuthRenewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.renew.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.renew.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.renew.post>[0]
      options?: Parameters<typeof client.auth.renew.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthRenew<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.renew.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.renew.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.renew.post>[0]
          options?: Parameters<typeof client.auth.renew.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthRenewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function getPostAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.token.post>[0]
          options?: Parameters<typeof client.auth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'DELETE'] as const
}

export function getDeleteAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.delete>[0]
      options?: Parameters<typeof client.auth.token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.token.delete>[0]
          options?: Parameters<typeof client.auth.token.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthTokenAccessMutationKey() {
  return ['auth', '/auth/token/access', 'POST'] as const
}

export function getPostAuthTokenAccessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.access.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.access.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.token.access.post>[0]
      options?: Parameters<typeof client.auth.token.access.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthTokenAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.access.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.access.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.token.access.post>[0]
          options?: Parameters<typeof client.auth.token.access.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthTokenAccessMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthTokenCodeQueryKey() {
  return ['auth', '/auth/token/code'] as const
}

export function getAuthTokenCodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.token.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.code.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.token.code.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.code.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthTokenCodeQueryKey>
  >({
    queryKey: getAuthTokenCodeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.token.code.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthTokenCode<
  TData = Extract<Awaited<ReturnType<typeof client.auth.token.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.code.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.code.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTokenCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.token.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthTokenCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthTokenCode<
  TData = Extract<Awaited<ReturnType<typeof client.auth.token.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.code.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.code.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTokenCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.token.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthTokenCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBanksQueryKey(options?: Parameters<typeof client.banks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks', keyArgs] as const
}

export function getBanksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.banks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.banks.get>>['error'], null>,
>(options?: Parameters<typeof client.banks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.banks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBanksQueryKey>
  >({
    queryKey: getBanksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.banks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBanks<
  TData = Extract<Awaited<ReturnType<typeof client.banks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.banks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.banks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBanksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.banks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBanksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBanks<
  TData = Extract<Awaited<ReturnType<typeof client.banks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.banks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.banks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBanksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.banks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBanksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBanksCategoriesMutationKey() {
  return ['banks', '/banks/categories', 'POST'] as const
}

export function getPostBanksCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.banks.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.banks.categories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.banks.categories.post>[0]
      options?: Parameters<typeof client.banks.categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBanksCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.banks.categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBanksCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.banks.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.banks.categories.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.banks.categories.post>[0]
          options?: Parameters<typeof client.banks.categories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBanksCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBanksCategoriesIdCategoryMutationKey() {
  return ['banks', '/banks/categories/{id_category}', 'POST'] as const
}

export function getPostBanksCategoriesIdCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.banks.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.banks.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.banks.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.banks.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBanksCategoriesIdCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.banks.categories(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBanksCategoriesIdCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.banks.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks.categories>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.banks.categories>['post']>[0]
          options?: Parameters<ReturnType<typeof client.banks.categories>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBanksCategoriesIdCategoryMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteBanksCategoriesIdCategoryMutationKey() {
  return ['banks', '/banks/categories/{id_category}', 'DELETE'] as const
}

export function getDeleteBanksCategoriesIdCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.banks.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.banks.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.banks.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.banks.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBanksCategoriesIdCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.banks.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBanksCategoriesIdCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.banks.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks.categories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.banks.categories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.banks.categories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBanksCategoriesIdCategoryMutationOptions<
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

export function getBanksIdBankQueryKey(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks/{id_bank}', params, keyArgs] as const
}

export function getBanksIdBankQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdBankQueryKey>
  >({
    queryKey: getBanksIdBankQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdBank<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdBankQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBanksIdBankQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBanksIdBank<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdBankQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBanksIdBankQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBanksIdConnectorConnectionsQueryKey(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks/{id_connector}/connections', params, keyArgs] as const
}

export function getBanksIdConnectorConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdConnectorConnectionsQueryKey>
  >({
    queryKey: getBanksIdConnectorConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdConnectorConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBanksIdConnectorConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBanksIdConnectorConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBanksIdConnectorConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBanksIdConnectorLogosQueryKey(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['logos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks/{id_connector}/logos', params, keyArgs] as const
}

export function getBanksIdConnectorLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['logos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdConnectorLogosQueryKey>
  >({
    queryKey: getBanksIdConnectorLogosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .logos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdConnectorLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['logos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBanksIdConnectorLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBanksIdConnectorLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['logos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBanksIdConnectorLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBanksIdConnectorLogosMainQueryKey(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['logos']['main']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks/{id_connector}/logos/main', params, keyArgs] as const
}

export function getBanksIdConnectorLogosMainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['logos']['main']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdConnectorLogosMainQueryKey>
  >({
    queryKey: getBanksIdConnectorLogosMainQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .logos.main.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdConnectorLogosMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorLogosMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['logos']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBanksIdConnectorLogosMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBanksIdConnectorLogosMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorLogosMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['logos']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBanksIdConnectorLogosMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBanksIdConnectorLogosThumbnailQueryKey(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks/{id_connector}/logos/thumbnail', params, keyArgs] as const
}

export function getBanksIdConnectorLogosThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdConnectorLogosThumbnailQueryKey>
  >({
    queryKey: getBanksIdConnectorLogosThumbnailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .logos.thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdConnectorLogosThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorLogosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBanksIdConnectorLogosThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBanksIdConnectorLogosThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorLogosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['logos']['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBanksIdConnectorLogosThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBanksIdConnectorSourcesQueryKey(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks/{id_connector}/sources', params, keyArgs] as const
}

export function getBanksIdConnectorSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: Parameters<ReturnType<typeof client.banks>['sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdConnectorSourcesQueryKey>
  >({
    queryKey: getBanksIdConnectorSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdConnectorSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBanksIdConnectorSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBanksIdConnectorSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.banks>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banks>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBanksIdConnectorSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryKey(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'banks',
    '/banks/{id_connector}/sources/{id_connector_source}/fields',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
  >({
    queryKey: getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .sources(params2)
        .fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdConnectorSourcesIdConnectorSourceFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBanksIdConnectorSourcesIdConnectorSourceFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBanksIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBanksIdConnectorSourcesIdSourceQueryKey(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banks', '/banks/{id_connector}/sources/{id_source}', params, params2, keyArgs] as const
}

export function getBanksIdConnectorSourcesIdSourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBanksIdConnectorSourcesIdSourceQueryKey>
  >({
    queryKey: getBanksIdConnectorSourcesIdSourceQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banks(params)
        .sources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBanksIdConnectorSourcesIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorSourcesIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBanksIdConnectorSourcesIdSourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBanksIdConnectorSourcesIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.banks>[0],
  params2: Parameters<ReturnType<typeof client.banks>['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBanksIdConnectorSourcesIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.banks>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBanksIdConnectorSourcesIdSourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function getPostCategoriesKeywordsMutationKey() {
  return ['categories', '/categories/keywords', 'POST'] as const
}

export function getPostCategoriesKeywordsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.keywords.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.categories.keywords.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.categories.keywords.post>[0]
      options?: Parameters<typeof client.categories.keywords.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesKeywordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories.keywords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategoriesKeywords<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.keywords.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.categories.keywords.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.categories.keywords.post>[0]
          options?: Parameters<typeof client.categories.keywords.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCategoriesKeywordsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCategoriesKeywordsIdKeywordMutationKey() {
  return ['categories', '/categories/keywords/{id_keyword}', 'DELETE'] as const
}

export function getDeleteCategoriesKeywordsIdKeywordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories.keywords>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.categories.keywords>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories.keywords>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.categories.keywords>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.categories.keywords>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCategoriesKeywordsIdKeywordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories.keywords(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCategoriesKeywordsIdKeyword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.categories.keywords>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.categories.keywords>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories.keywords>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.categories.keywords>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.categories.keywords>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCategoriesKeywordsIdKeywordMutationOptions<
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

export function getPostCategorizeMutationKey() {
  return ['categorize', '/categorize', 'POST'] as const
}

export function getPostCategorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.categorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.categorize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.categorize.post>[0]
      options?: Parameters<typeof client.categorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategorize<
  TError = Exclude<Awaited<ReturnType<typeof client.categorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.categorize.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.categorize.post>[0]
          options?: Parameters<typeof client.categorize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCategorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCertificateTypeQueryKey(
  params: Parameters<typeof client.certificate>[0],
  options?: Parameters<ReturnType<typeof client.certificate>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['certificate', '/certificate/{type}', params, keyArgs] as const
}

export function getCertificateTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificate>[0],
  options?: Parameters<ReturnType<typeof client.certificate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCertificateTypeQueryKey>
  >({
    queryKey: getCertificateTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .certificate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCertificateType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certificate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCertificateTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCertificateType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.certificate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificateTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certificate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCertificateTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClientsQueryKey(options?: Parameters<typeof client.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients', keyArgs] as const
}

export function getClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsQueryKey>
  >({
    queryKey: getClientsQueryKey(options),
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

export function useClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClients<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClientsMutationKey() {
  return ['clients', '/clients', 'POST'] as const
}

export function getPostClientsMutationOptions<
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
    mutationKey: getPostClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClients<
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
  const mutationDefaults = getPostClientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientsIdClientQueryKey(
  params: Parameters<typeof client.clients>[0],
  options?: Parameters<ReturnType<typeof client.clients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/{id_client}', params, keyArgs] as const
}

export function getClientsIdClientQueryOptions<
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
    ReturnType<typeof getClientsIdClientQueryKey>
  >({
    queryKey: getClientsIdClientQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientsIdClient<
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
        ReturnType<typeof getClientsIdClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsIdClientQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientsIdClient<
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
        ReturnType<typeof getClientsIdClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsIdClientQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutClientsIdClientMutationKey() {
  return ['clients', '/clients/{id_client}', 'PUT'] as const
}

export function getPutClientsIdClientMutationOptions<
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
    mutationKey: getPutClientsIdClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClientsIdClient<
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
  const mutationDefaults = getPutClientsIdClientMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteClientsIdClientMutationKey() {
  return ['clients', '/clients/{id_client}', 'DELETE'] as const
}

export function getDeleteClientsIdClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClientsIdClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClientsIdClient<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClientsIdClientMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClientsIdClientLogoMutationKey() {
  return ['clients', '/clients/{id_client}/logo', 'POST'] as const
}

export function getPostClientsIdClientLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['logo']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['logo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientsIdClientLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).logo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClientsIdClientLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.clients>['logo']['post']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['logo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientsIdClientLogoMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteClientsIdClientLogoMutationKey() {
  return ['clients', '/clients/{id_client}/logo', 'DELETE'] as const
}

export function getDeleteClientsIdClientLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clients>['logo']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['logo']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClientsIdClientLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).logo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClientsIdClientLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['logo']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.clients>['logo']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['logo']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClientsIdClientLogoMutationOptions<TError, TOnMutateResult>(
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

export function getConfigQueryKey(options?: Parameters<typeof client.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config', keyArgs] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConfigMutationKey() {
  return ['config', '/config', 'POST'] as const
}

export function getPostConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.config.post>[0]
      options?: Parameters<typeof client.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.config.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.config.post>[0]
          options?: Parameters<typeof client.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfigLogsQueryKey(options?: Parameters<typeof client.config.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config/logs', keyArgs] as const
}

export function getConfigLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.config.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigLogsQueryKey>
  >({
    queryKey: getConfigLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigLogs<
  TData = Extract<Awaited<ReturnType<typeof client.config.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigLogs<
  TData = Extract<Awaited<ReturnType<typeof client.config.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectionsIdConnectionLogsQueryKey(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/{id_connection}/logs', params, keyArgs] as const
}

export function getConnectionsIdConnectionLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsIdConnectionLogsQueryKey>
  >({
    queryKey: getConnectionsIdConnectionLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsIdConnectionLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdConnectionLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsIdConnectionLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsIdConnectionLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdConnectionLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsIdConnectionLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsIdConnectionSourcesQueryKey(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/{id_connection}/sources', params, keyArgs] as const
}

export function getConnectionsIdConnectionSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsIdConnectionSourcesQueryKey>
  >({
    queryKey: getConnectionsIdConnectionSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsIdConnectionSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdConnectionSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsIdConnectionSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsIdConnectionSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdConnectionSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsIdConnectionSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectionsIdConnectionSourcesIdSourceMutationKey() {
  return ['connections', '/connections/{id_connection}/sources/{id_source}', 'PUT'] as const
}

export function getPutConnectionsIdConnectionSourcesIdSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.connections>['sources']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.connections>['sources']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsIdConnectionSourcesIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).sources(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsIdConnectionSourcesIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.connections>['sources']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connections>['sources']>['put']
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
  const mutationDefaults = getPutConnectionsIdConnectionSourcesIdSourceMutationOptions<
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

export function getPostConnectionsIdConnectionSourcesIdSourceMutationKey() {
  return ['connections', '/connections/{id_connection}/sources/{id_source}', 'POST'] as const
}

export function getPostConnectionsIdConnectionSourcesIdSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.connections>['sources']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.connections>['sources']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsIdConnectionSourcesIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).sources(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectionsIdConnectionSourcesIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.connections>['sources']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connections>['sources']>['post']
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
  const mutationDefaults = getPostConnectionsIdConnectionSourcesIdSourceMutationOptions<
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

export function getDeleteConnectionsIdConnectionSourcesIdSourceMutationKey() {
  return ['connections', '/connections/{id_connection}/sources/{id_source}', 'DELETE'] as const
}

export function getDeleteConnectionsIdConnectionSourcesIdSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.connections>['sources']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.connections>['sources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsIdConnectionSourcesIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .connections(params)
        .sources(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionsIdConnectionSourcesIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connections>['sources']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.connections>['sources']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connections>['sources']>['delete']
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
  const mutationDefaults = getDeleteConnectionsIdConnectionSourcesIdSourceMutationOptions<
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

export function getConnectorsQueryKey(options?: Parameters<typeof client.connectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connectors', '/connectors', keyArgs] as const
}

export function getConnectorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connectors.get>>['error'], null>,
>(options?: Parameters<typeof client.connectors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connectors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsQueryKey>
  >({
    queryKey: getConnectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectors<
  TData = Extract<Awaited<ReturnType<typeof client.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectors<
  TData = Extract<Awaited<ReturnType<typeof client.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutConnectorsMutationKey() {
  return ['connectors', '/connectors', 'PUT'] as const
}

export function getPutConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connectors.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connectors.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connectors.put>[0]
      options?: Parameters<typeof client.connectors.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectors<
  TError = Exclude<Awaited<ReturnType<typeof client.connectors.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connectors.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connectors.put>[0]
          options?: Parameters<typeof client.connectors.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectorsMutationKey() {
  return ['connectors', '/connectors', 'POST'] as const
}

export function getPostConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connectors.post>[0]
      options?: Parameters<typeof client.connectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectors<
  TError = Exclude<Awaited<ReturnType<typeof client.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connectors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connectors.post>[0]
          options?: Parameters<typeof client.connectors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectorsIdConnectorQueryKey(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connectors', '/connectors/{id_connector}', params, keyArgs] as const
}

export function getConnectorsIdConnectorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsIdConnectorQueryKey>
  >({
    queryKey: getConnectorsIdConnectorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connectors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorsIdConnector<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectorsIdConnectorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorsIdConnector<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectorsIdConnectorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectorsIdConnectorMutationKey() {
  return ['connectors', '/connectors/{id_connector}', 'PUT'] as const
}

export function getPutConnectorsIdConnectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connectors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connectors>['put']>[0]
      options?: Parameters<ReturnType<typeof client.connectors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectorsIdConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectorsIdConnector<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connectors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connectors>['put']>[0]
          options?: Parameters<ReturnType<typeof client.connectors>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectorsIdConnectorMutationOptions<TError, TOnMutateResult>(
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

export function getConnectorsIdConnectorLogosQueryKey(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['logos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connectors', '/connectors/{id_connector}/logos', params, keyArgs] as const
}

export function getConnectorsIdConnectorLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['logos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsIdConnectorLogosQueryKey>
  >({
    queryKey: getConnectorsIdConnectorLogosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connectors(params)
        .logos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorsIdConnectorLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['logos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectorsIdConnectorLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorsIdConnectorLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['logos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectorsIdConnectorLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectorsIdConnectorLogosMutationKey() {
  return ['connectors', '/connectors/{id_connector}/logos', 'PUT'] as const
}

export function getPutConnectorsIdConnectorLogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connectors>['logos']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connectors>['logos']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectorsIdConnectorLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors(params).logos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectorsIdConnectorLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connectors>['logos']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connectors>['logos']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectorsIdConnectorLogosMutationOptions<TError, TOnMutateResult>(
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

export function getPostConnectorsIdConnectorLogosMutationKey() {
  return ['connectors', '/connectors/{id_connector}/logos', 'POST'] as const
}

export function getPostConnectorsIdConnectorLogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connectors>['logos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.connectors>['logos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectorsIdConnectorLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors(params).logos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectorsIdConnectorLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connectors>['logos']['post']>[0]
          options?: Parameters<ReturnType<typeof client.connectors>['logos']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectorsIdConnectorLogosMutationOptions<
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

export function getConnectorsIdConnectorLogosMainQueryKey(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['logos']['main']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connectors', '/connectors/{id_connector}/logos/main', params, keyArgs] as const
}

export function getConnectorsIdConnectorLogosMainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['logos']['main']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsIdConnectorLogosMainQueryKey>
  >({
    queryKey: getConnectorsIdConnectorLogosMainQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connectors(params)
        .logos.main.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorsIdConnectorLogosMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorLogosMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['logos']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectorsIdConnectorLogosMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorsIdConnectorLogosMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorLogosMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['logos']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectorsIdConnectorLogosMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectorsIdConnectorLogosThumbnailQueryKey(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connectors', '/connectors/{id_connector}/logos/thumbnail', params, keyArgs] as const
}

export function getConnectorsIdConnectorLogosThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsIdConnectorLogosThumbnailQueryKey>
  >({
    queryKey: getConnectorsIdConnectorLogosThumbnailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connectors(params)
        .logos.thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorsIdConnectorLogosThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorLogosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectorsIdConnectorLogosThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorsIdConnectorLogosThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorLogosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['logos']['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectorsIdConnectorLogosThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectorsIdConnectorLogosIdLogoMutationKey() {
  return ['connectors', '/connectors/{id_connector}/logos/{id_logo}', 'PUT'] as const
}

export function getPutConnectorsIdConnectorLogosIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['logos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectorsIdConnectorLogosIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors(params).logos(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectorsIdConnectorLogosIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['logos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['logos']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectorsIdConnectorLogosIdLogoMutationOptions<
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

export function getDeleteConnectorsIdConnectorLogosIdLogoMutationKey() {
  return ['connectors', '/connectors/{id_connector}/logos/{id_logo}', 'DELETE'] as const
}

export function getDeleteConnectorsIdConnectorLogosIdLogoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['logos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectorsIdConnectorLogosIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors(params).logos(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectorsIdConnectorLogosIdLogo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['logos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connectors>['logos']>['delete']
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
  const mutationDefaults = getDeleteConnectorsIdConnectorLogosIdLogoMutationOptions<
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

export function getConnectorsIdConnectorSourcesQueryKey(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connectors', '/connectors/{id_connector}/sources', params, keyArgs] as const
}

export function getConnectorsIdConnectorSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: Parameters<ReturnType<typeof client.connectors>['sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsIdConnectorSourcesQueryKey>
  >({
    queryKey: getConnectorsIdConnectorSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connectors(params)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorsIdConnectorSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectorsIdConnectorSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorsIdConnectorSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connectors>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectorsIdConnectorSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectorsIdConnectorSourcesMutationKey() {
  return ['connectors', '/connectors/{id_connector}/sources', 'PUT'] as const
}

export function getPutConnectorsIdConnectorSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connectors>['sources']['put']>[0]
      options?: Parameters<ReturnType<typeof client.connectors>['sources']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectorsIdConnectorSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors(params).sources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectorsIdConnectorSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connectors>['sources']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connectors>['sources']['put']>[0]
          options?: Parameters<ReturnType<typeof client.connectors>['sources']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectorsIdConnectorSourcesMutationOptions<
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

export function getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryKey(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'connectors',
    '/connectors/{id_connector}/sources/{id_connector_source}/fields',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
  >({
    queryKey: getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connectors(params)
        .sources(params2)
        .fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorsIdConnectorSourcesIdConnectorSourceFields<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorsIdConnectorSourcesIdConnectorSourceFields<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.connectors>['sources']>['fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectorsIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectorsIdConnectorSourcesIdSourceQueryKey(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'connectors',
    '/connectors/{id_connector}/sources/{id_source}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConnectorsIdConnectorSourcesIdSourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorsIdConnectorSourcesIdSourceQueryKey>
  >({
    queryKey: getConnectorsIdConnectorSourcesIdSourceQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connectors(params)
        .sources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorsIdConnectorSourcesIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorSourcesIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectorsIdConnectorSourcesIdSourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorsIdConnectorSourcesIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorsIdConnectorSourcesIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectorsIdConnectorSourcesIdSourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectorsIdConnectorSourcesIdSourceMutationKey() {
  return ['connectors', '/connectors/{id_connector}/sources/{id_source}', 'PUT'] as const
}

export function getPutConnectorsIdConnectorSourcesIdSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.connectors>['sources']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.connectors>['sources']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectorsIdConnectorSourcesIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connectors(params).sources(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectorsIdConnectorSourcesIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connectors>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connectors>['sources']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.connectors>['sources']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connectors>['sources']>['put']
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
  const mutationDefaults = getPutConnectorsIdConnectorSourcesIdSourceMutationOptions<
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

export function getIncidentsQueryKey(options?: Parameters<typeof client.incidents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['incidents', '/incidents', keyArgs] as const
}

export function getIncidentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(options?: Parameters<typeof client.incidents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIncidentsQueryKey>
  >({
    queryKey: getIncidentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.incidents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncidentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncidentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInvoicingQueryKey(options?: Parameters<typeof client.invoicing.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoicing', '/invoicing', keyArgs] as const
}

export function getInvoicingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invoicing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoicing.get>>['error'], null>,
>(options?: Parameters<typeof client.invoicing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invoicing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicingQueryKey>
  >({
    queryKey: getInvoicingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invoicing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvoicing<
  TData = Extract<Awaited<ReturnType<typeof client.invoicing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoicing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invoicing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invoicing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvoicingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvoicing<
  TData = Extract<Awaited<ReturnType<typeof client.invoicing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoicing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invoicing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invoicing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvoicingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsQueryKey(options?: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function getLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsQueryKey>
  >({
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMonitoringQueryKey(options?: Parameters<typeof client.monitoring.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitoring', '/monitoring', keyArgs] as const
}

export function getMonitoringQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.monitoring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitoring.get>>['error'], null>,
>(options?: Parameters<typeof client.monitoring.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.monitoring.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMonitoringQueryKey>
  >({
    queryKey: getMonitoringQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.monitoring.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMonitoring<
  TData = Extract<Awaited<ReturnType<typeof client.monitoring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitoring.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.monitoring.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMonitoringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.monitoring.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMonitoringQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMonitoring<
  TData = Extract<Awaited<ReturnType<typeof client.monitoring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitoring.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.monitoring.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMonitoringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.monitoring.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMonitoringQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProvidersQueryKey(options?: Parameters<typeof client.providers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers', keyArgs] as const
}

export function getProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersQueryKey>
  >({
    queryKey: getProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProvidersIdConnectorConnectionsQueryKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{id_connector}/connections', params, keyArgs] as const
}

export function getProvidersIdConnectorConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdConnectorConnectionsQueryKey>
  >({
    queryKey: getProvidersIdConnectorConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdConnectorConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdConnectorConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdConnectorConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdConnectorConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersIdConnectorLogosQueryKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['logos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{id_connector}/logos', params, keyArgs] as const
}

export function getProvidersIdConnectorLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['logos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdConnectorLogosQueryKey>
  >({
    queryKey: getProvidersIdConnectorLogosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .logos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdConnectorLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['logos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdConnectorLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdConnectorLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['logos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdConnectorLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersIdConnectorLogosMainQueryKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['logos']['main']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{id_connector}/logos/main', params, keyArgs] as const
}

export function getProvidersIdConnectorLogosMainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['logos']['main']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdConnectorLogosMainQueryKey>
  >({
    queryKey: getProvidersIdConnectorLogosMainQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .logos.main.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdConnectorLogosMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorLogosMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['logos']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdConnectorLogosMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdConnectorLogosMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorLogosMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['logos']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdConnectorLogosMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersIdConnectorLogosThumbnailQueryKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{id_connector}/logos/thumbnail', params, keyArgs] as const
}

export function getProvidersIdConnectorLogosThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdConnectorLogosThumbnailQueryKey>
  >({
    queryKey: getProvidersIdConnectorLogosThumbnailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .logos.thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdConnectorLogosThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorLogosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdConnectorLogosThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdConnectorLogosThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorLogosThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['logos']['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdConnectorLogosThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersIdConnectorSourcesQueryKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{id_connector}/sources', params, keyArgs] as const
}

export function getProvidersIdConnectorSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdConnectorSourcesQueryKey>
  >({
    queryKey: getProvidersIdConnectorSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdConnectorSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdConnectorSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdConnectorSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdConnectorSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryKey(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'providers',
    '/providers/{id_connector}/sources/{id_connector_source}/fields',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
  >({
    queryKey: getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .sources(params2)
        .fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdConnectorSourcesIdConnectorSourceFields<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdConnectorSourcesIdConnectorSourceFields<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.providers>['sources']>['fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdConnectorSourcesIdConnectorSourceFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersIdConnectorSourcesIdSourceQueryKey(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'providers',
    '/providers/{id_connector}/sources/{id_source}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProvidersIdConnectorSourcesIdSourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdConnectorSourcesIdSourceQueryKey>
  >({
    queryKey: getProvidersIdConnectorSourcesIdSourceQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .sources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdConnectorSourcesIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorSourcesIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdConnectorSourcesIdSourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdConnectorSourcesIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  params2: Parameters<ReturnType<typeof client.providers>['sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdConnectorSourcesIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.providers>['sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdConnectorSourcesIdSourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersIdProviderQueryKey(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/{id_provider}', params, keyArgs] as const
}

export function getProvidersIdProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersIdProviderQueryKey>
  >({
    queryKey: getProvidersIdProviderQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersIdProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersIdProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersIdProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersIdProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersIdProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPsd2RegistrationsQueryKey(
  options?: Parameters<(typeof client)['psd2-registrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['psd2-registrations', '/psd2-registrations', keyArgs] as const
}

export function getPsd2RegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['psd2-registrations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPsd2RegistrationsQueryKey>
  >({
    queryKey: getPsd2RegistrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['psd2-registrations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePsd2Registrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPsd2RegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['psd2-registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPsd2RegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePsd2Registrations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['psd2-registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPsd2RegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['psd2-registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPsd2RegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPsd2RegistrationsIdPsd2RegistrationQueryKey(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'psd2-registrations',
    '/psd2-registrations/{id_psd2-registration}',
    params,
    keyArgs,
  ] as const
}

export function getPsd2RegistrationsIdPsd2RegistrationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPsd2RegistrationsIdPsd2RegistrationQueryKey>
  >({
    queryKey: getPsd2RegistrationsIdPsd2RegistrationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['psd2-registrations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePsd2RegistrationsIdPsd2Registration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPsd2RegistrationsIdPsd2RegistrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPsd2RegistrationsIdPsd2RegistrationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePsd2RegistrationsIdPsd2Registration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPsd2RegistrationsIdPsd2RegistrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPsd2RegistrationsIdPsd2RegistrationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPsd2RegistrationsIdPsd2registrationLogsQueryKey(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'psd2-registrations',
    '/psd2-registrations/{id_psd2registration}/logs',
    params,
    keyArgs,
  ] as const
}

export function getPsd2RegistrationsIdPsd2registrationLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPsd2RegistrationsIdPsd2registrationLogsQueryKey>
  >({
    queryKey: getPsd2RegistrationsIdPsd2registrationLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['psd2-registrations'](params).logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePsd2RegistrationsIdPsd2registrationLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPsd2RegistrationsIdPsd2registrationLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPsd2RegistrationsIdPsd2registrationLogsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePsd2RegistrationsIdPsd2registrationLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['psd2-registrations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPsd2RegistrationsIdPsd2registrationLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['psd2-registrations']>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPsd2RegistrationsIdPsd2registrationLogsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPublickeyQueryKey() {
  return ['publickey', '/publickey'] as const
}

export function getPublickeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.publickey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publickey.get>>['error'], null>,
>(options?: Parameters<typeof client.publickey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.publickey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublickeyQueryKey>
  >({
    queryKey: getPublickeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.publickey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePublickey<
  TData = Extract<Awaited<ReturnType<typeof client.publickey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publickey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.publickey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublickeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publickey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPublickeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePublickey<
  TData = Extract<Awaited<ReturnType<typeof client.publickey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.publickey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.publickey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublickeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.publickey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPublickeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTestSyncMutationKey() {
  return ['test', '/test/sync', 'POST'] as const
}

export function getPostTestSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.sync.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.test.sync.post>[0]
      options?: Parameters<typeof client.test.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestSync<
  TError = Exclude<Awaited<ReturnType<typeof client.test.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.test.sync.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.test.sync.post>[0]
          options?: Parameters<typeof client.test.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTestSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestWebhooksMutationKey() {
  return ['test', '/test/webhooks', 'POST'] as const
}

export function getPostTestWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.test.webhooks.post>[0]
      options?: Parameters<typeof client.test.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.test.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.test.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.test.webhooks.post>[0]
          options?: Parameters<typeof client.test.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTestWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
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

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdUserQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}', params, keyArgs] as const
}

export function getUsersIdUserQueryOptions<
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
    ReturnType<typeof getUsersIdUserQueryKey>
  >({
    queryKey: getUsersIdUserQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUser<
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
        ReturnType<typeof getUsersIdUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdUserQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdUser<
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
        ReturnType<typeof getUsersIdUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdUserQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersIdUserMutationKey() {
  return ['users', '/users/{id_user}', 'DELETE'] as const
}

export function getDeleteUsersIdUserMutationOptions<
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
    mutationKey: getDeleteUsersIdUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUser<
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
  const mutationDefaults = getDeleteUsersIdUserMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserAccountTypesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['account_types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/account_types', params, keyArgs] as const
}

export function getUsersIdUserAccountTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['account_types']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserAccountTypesQueryKey>
  >({
    queryKey: getUsersIdUserAccountTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .account_types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserAccountTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['account_types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserAccountTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserAccountTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['account_types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['account_types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserAccountTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserAccountTypesIdAccountTypeQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['account_types']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/account_types/{id_account_type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersIdUserAccountTypesIdAccountTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['account_types']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserAccountTypesIdAccountTypeQueryKey>
  >({
    queryKey: getUsersIdUserAccountTypesIdAccountTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .account_types(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserAccountTypesIdAccountType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['account_types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountTypesIdAccountTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserAccountTypesIdAccountTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserAccountTypesIdAccountType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['account_types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountTypesIdAccountTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['account_types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserAccountTypesIdAccountTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserAccountsIdAccountCategoriesQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
) {
  return ['users', '/users/{id_user}/accounts/{id_account}/categories', params, params2] as const
}

export function getUsersIdUserAccountsIdAccountCategoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserAccountsIdAccountCategoriesQueryKey>
  >({
    queryKey: getUsersIdUserAccountsIdAccountCategoriesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .accounts(params2)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserAccountsIdAccountCategories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountsIdAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserAccountsIdAccountCategoriesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserAccountsIdAccountCategories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountsIdAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['accounts']>['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserAccountsIdAccountCategoriesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserAccountsIdAccountTransactionsclustersQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/accounts/{id_account}/transactionsclusters',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersIdUserAccountsIdAccountTransactionsclustersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserAccountsIdAccountTransactionsclustersQueryKey>
  >({
    queryKey: getUsersIdUserAccountsIdAccountTransactionsclustersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .accounts(params2)
        .transactionsclusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserAccountsIdAccountTransactionsclusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountsIdAccountTransactionsclustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserAccountsIdAccountTransactionsclustersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserAccountsIdAccountTransactionsclusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAccountsIdAccountTransactionsclustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserAccountsIdAccountTransactionsclustersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserAccountsIdAccountTransactionsclustersMutationKey() {
  return ['users', '/users/{id_user}/accounts/{id_account}/transactionsclusters', 'POST'] as const
}

export function getPostUsersIdUserAccountsIdAccountTransactionsclustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserAccountsIdAccountTransactionsclustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .accounts(params2)
        .transactionsclusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserAccountsIdAccountTransactionsclusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.users>['accounts']
              >['transactionsclusters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']['post']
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
  const mutationDefaults = getPostUsersIdUserAccountsIdAccountTransactionsclustersMutationOptions<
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

export function getPutUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey() {
  return [
    'users',
    '/users/{id_user}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
    'PUT',
  ] as const
}

export function getPutUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .accounts(params2)
        .transactionsclusters(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
            >['put']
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
    getPutUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey() {
  return [
    'users',
    '/users/{id_user}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .accounts(params2)
        .transactionsclusters(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['accounts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['accounts']>['transactionsclusters']
            >['delete']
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
    getDeleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserAlertsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/alerts', params, keyArgs] as const
}

export function getUsersIdUserAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserAlertsQueryKey>
  >({
    queryKey: getUsersIdUserAlertsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdUserAlertsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdUserAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdUserAlertsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdUserCategoriesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id_user}/categories', params] as const
}

export function getUsersIdUserCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserCategoriesQueryKey>
  >({
    queryKey: getUsersIdUserCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserCategoriesFullQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['categories']['full']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/categories/full', params, keyArgs] as const
}

export function getUsersIdUserCategoriesFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['categories']['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserCategoriesFullQueryKey>
  >({
    queryKey: getUsersIdUserCategoriesFullQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .categories.full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserCategoriesFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserCategoriesFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['categories']['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserCategoriesFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserCategoriesFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserCategoriesFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['categories']['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserCategoriesFullQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserCategoriesFullMutationKey() {
  return ['users', '/users/{id_user}/categories/full', 'POST'] as const
}

export function getPostUsersIdUserCategoriesFullMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['categories']['full']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['categories']['full']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserCategoriesFullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).categories.full.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserCategoriesFull<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['categories']['full']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['categories']['full']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['categories']['full']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdUserCategoriesFullMutationOptions<TError, TOnMutateResult>(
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

export function getPutUsersIdUserCategoriesFullIdFullMutationKey() {
  return ['users', '/users/{id_user}/categories/full/{id_full}', 'PUT'] as const
}

export function getPutUsersIdUserCategoriesFullIdFullMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']['full']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdUserCategoriesFullIdFullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).categories.full(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserCategoriesFullIdFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']['full']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['categories']['full']>['put']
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
  const mutationDefaults = getPutUsersIdUserCategoriesFullIdFullMutationOptions<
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

export function getDeleteUsersIdUserCategoriesFullIdFullMutationKey() {
  return ['users', '/users/{id_user}/categories/full/{id_full}', 'DELETE'] as const
}

export function getDeleteUsersIdUserCategoriesFullIdFullMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']['full']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserCategoriesFullIdFullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .categories.full(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserCategoriesFullIdFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['categories']['full']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['categories']['full']>['delete']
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
  const mutationDefaults = getDeleteUsersIdUserCategoriesFullIdFullMutationOptions<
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

export function getUsersIdUserConfigQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id_user}/config', params] as const
}

export function getUsersIdUserConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConfigQueryKey>
  >({
    queryKey: getUsersIdUserConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdUserConfigQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdUserConfigQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersIdUserConfigMutationKey() {
  return ['users', '/users/{id_user}/config', 'POST'] as const
}

export function getPostUsersIdUserConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['config']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['config']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['config']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdUserConfigMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConfigMutationKey() {
  return ['users', '/users/{id_user}/config', 'DELETE'] as const
}

export function getDeleteUsersIdUserConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['config']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['config']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['config']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['config']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['config']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['config']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['config']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdUserConfigMutationOptions<TError, TOnMutateResult>(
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

export function getUsersIdUserConnectionsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/connections', params, keyArgs] as const
}

export function getUsersIdUserConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserConnectionsMutationKey() {
  return ['users', '/users/{id_user}/connections', 'POST'] as const
}

export function getPostUsersIdUserConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['connections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['connections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['connections']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['connections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdUserConnectionsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsersIdUserConnectionsMutationKey() {
  return ['users', '/users/{id_user}/connections', 'DELETE'] as const
}

export function getDeleteUsersIdUserConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['connections']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['connections']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['connections']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).connections.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['connections']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['connections']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['connections']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['connections']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdUserConnectionsMutationOptions<TError, TOnMutateResult>(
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

export function getPutUsersIdUserConnectionsIdConnectionMutationKey() {
  return ['users', '/users/{id_user}/connections/{id_connection}', 'PUT'] as const
}

export function getPutUsersIdUserConnectionsIdConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdUserConnectionsIdConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).connections(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdUserConnectionsIdConnectionMutationOptions<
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

export function getPostUsersIdUserConnectionsIdConnectionMutationKey() {
  return ['users', '/users/{id_user}/connections/{id_connection}', 'POST'] as const
}

export function getPostUsersIdUserConnectionsIdConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserConnectionsIdConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).connections(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConnectionsIdConnection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['post']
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
  const mutationDefaults = getPostUsersIdUserConnectionsIdConnectionMutationOptions<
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

export function getDeleteUsersIdUserConnectionsIdConnectionMutationKey() {
  return ['users', '/users/{id_user}/connections/{id_connection}', 'DELETE'] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserConnectionsIdConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).connections(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['delete']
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
  const mutationDefaults = getDeleteUsersIdUserConnectionsIdConnectionMutationOptions<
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

export function getUsersIdUserConnectionsIdConnectionAccountsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionAccountsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsMutationKey() {
  return ['users', '/users/{id_user}/connections/{id_connection}/accounts', 'PUT'] as const
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdUserConnectionsIdConnectionAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnectionAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['put']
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
  const mutationDefaults = getPutUsersIdUserConnectionsIdConnectionAccountsMutationOptions<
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

export function getPostUsersIdUserConnectionsIdConnectionAccountsMutationKey() {
  return ['users', '/users/{id_user}/connections/{id_connection}/accounts', 'POST'] as const
}

export function getPostUsersIdUserConnectionsIdConnectionAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserConnectionsIdConnectionAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConnectionsIdConnectionAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['post']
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
  const mutationDefaults = getPostUsersIdUserConnectionsIdConnectionAccountsMutationOptions<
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

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsMutationKey() {
  return ['users', '/users/{id_user}/connections/{id_connection}/accounts', 'DELETE'] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserConnectionsIdConnectionAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']['delete']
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
  const mutationDefaults = getDeleteUsersIdUserConnectionsIdConnectionAccountsMutationOptions<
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

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}',
    'PUT',
  ] as const
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnectionAccountsIdAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['put']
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
  const mutationDefaults = getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['delete']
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
    getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
) {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/categories',
    params,
    params2,
    params3,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['categories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['categories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['categories']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['categories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['categories']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['categories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['categories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['categories']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['delta']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/delta',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['delta']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['delta']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['delta']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['delta']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .delta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['delta']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['delta']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['delta']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['delta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['delta']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['delta']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['delta']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['delta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/logs',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['logs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['logs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['logs']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['logs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['logs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['logs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['logs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['sources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/sources',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['sources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['sources']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['sources']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountSources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['sources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['sources']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['sources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountSources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['sources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['sources']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['sources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions',
    'POST',
  ] as const
}

export function getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']['post']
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
    getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']['delete']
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
    getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}',
    'PUT',
  ] as const
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['put']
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
    getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryKey
    >
  >({
    queryKey:
      getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions(params4)
        .informations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactions']
              >['informations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']
      >['informations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactions']
              >['informations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']
      >['informations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations',
    'PUT',
  ] as const
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions(params4)
        .informations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactions']
              >['informations']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['informations']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['informations']['put']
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
    getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions(params4)
        .informations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactions']
              >['informations']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['informations']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['informations']['delete']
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
    getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']
      >['informations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations/{id_information}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactions']
      >['informations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['informations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryKey
    >
  >({
    queryKey:
      getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions(params4)
        .informations(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                  >['transactions']
                >['informations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                  >['transactions']
                >['informations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactions']
        >['informations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactions/{id_transaction}/informations/{id_information}',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactions']
            >['informations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactions(params4)
        .informations(params5)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactions']
          >['informations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactions']
    >['informations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                  >['transactions']
                >['informations']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactions']
              >['informations']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactions']
              >['informations']
            >['delete']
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
    getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactionsclusters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactionsclusters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryKey
    >
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactionsclusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactionsclusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactionsclusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactionsclusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
      >['transactionsclusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters',
    'POST',
  ] as const
}

export function getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactionsclusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
        >['transactionsclusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactionsclusters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactionsclusters']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactionsclusters']['post']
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
    getPostUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
    'PUT',
  ] as const
}

export function getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactionsclusters']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactionsclusters']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactionsclusters(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactionsclusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactionsclusters']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactionsclusters']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactionsclusters']
            >['put']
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
    getPutUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/accounts/{id_account}/transactionsclusters/{id_transactionscluster}',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactionsclusters']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
            >['transactionsclusters']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .accounts(params3)
        .transactionsclusters(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
          >['transactionsclusters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['accounts']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
    >['transactionsclusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
                >['transactionsclusters']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactionsclusters']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['accounts']
              >['transactionsclusters']
            >['delete']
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
    getDeleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionInformationsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/informations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionInformationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionInformationsQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionInformationsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .informations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionInformations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionInformationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionInformationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionInformations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionInformationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['informations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionInformationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionLogsQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/logs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionLogsQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionLogsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionSourcesQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/sources',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionSourcesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionSourcesQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionSourcesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionSources<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionSourcesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionSources<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['sources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionSourcesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/sources/{id_source}',
    'PUT',
  ] as const
}

export function getPutUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .sources(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnectionSourcesIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['sources']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['put']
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
  const mutationDefaults = getPutUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/sources/{id_source}',
    'POST',
  ] as const
}

export function getPostUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .sources(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConnectionsIdConnectionSourcesIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['sources']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['sources']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['sources']
            >['post']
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
  const mutationDefaults = getPostUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/sources/{id_source}',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['sources']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .sources(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionSourcesIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['connections']>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['sources']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['sources']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['sources']
            >['delete']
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
    getDeleteUsersIdUserConnectionsIdConnectionSourcesIdSourceMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/transactionsclusters',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryKey>
  >({
    queryKey: getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .transactionsclusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserConnectionsIdConnectionTransactionsclusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.users>['connections']
              >['transactionsclusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserConnectionsIdConnectionTransactionsclusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.users>['connections']
              >['transactionsclusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserConnectionsIdConnectionTransactionsclustersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserConnectionsIdConnectionTransactionsclustersMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/transactionsclusters',
    'POST',
  ] as const
}

export function getPostUsersIdUserConnectionsIdConnectionTransactionsclustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserConnectionsIdConnectionTransactionsclustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .transactionsclusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserConnectionsIdConnectionTransactionsclusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.users>['connections']
              >['transactionsclusters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.users>['connections']
            >['transactionsclusters']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.users>['connections']
            >['transactionsclusters']['post']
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
    getPostUsersIdUserConnectionsIdConnectionTransactionsclustersMutationOptions<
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

export function getPutUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/transactionsclusters/{id_transactionscluster}',
    'PUT',
  ] as const
}

export function getPutUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .transactionsclusters(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
            >['put']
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
    getPutUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationKey() {
  return [
    'users',
    '/users/{id_user}/connections/{id_connection}/transactionsclusters/{id_transactionscluster}',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .connections(params2)
        .transactionsclusters(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['connections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['connections']>['transactionsclusters']
            >['delete']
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
    getDeleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserForecastQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id_user}/forecast', params] as const
}

export function getUsersIdUserForecastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['forecast']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserForecastQueryKey>
  >({
    queryKey: getUsersIdUserForecastQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .forecast.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserForecast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserForecastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['forecast']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserForecastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserForecast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['forecast']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserForecastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['forecast']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserForecastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserLogsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/logs', params, keyArgs] as const
}

export function getUsersIdUserLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserLogsQueryKey>
  >({
    queryKey: getUsersIdUserLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdUserLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdUserLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdUserLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdUserProfilesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/profiles', params, keyArgs] as const
}

export function getUsersIdUserProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserProfilesQueryKey>
  >({
    queryKey: getUsersIdUserProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserProfilesMainQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profiles']['main']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/profiles/main', params, keyArgs] as const
}

export function getUsersIdUserProfilesMainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profiles']['main']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserProfilesMainQueryKey>
  >({
    queryKey: getUsersIdUserProfilesMainQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .profiles.main.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserProfilesMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserProfilesMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profiles']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserProfilesMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserProfilesMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profiles']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserProfilesMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profiles']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserProfilesMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdUserProfilesIdProfileQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['profiles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/profiles/{id_profile}', params, params2, keyArgs] as const
}

export function getUsersIdUserProfilesIdProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['profiles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserProfilesIdProfileQueryKey>
  >({
    queryKey: getUsersIdUserProfilesIdProfileQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .profiles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserProfilesIdProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserProfilesIdProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserProfilesIdProfileQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserProfilesIdProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserProfilesIdProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserProfilesIdProfileQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserTokenMutationKey() {
  return ['users', '/users/{id_user}/token', 'POST'] as const
}

export function getPostUsersIdUserTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['token']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['token']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdUserTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdUserTransactionsclustersQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id_user}/transactionsclusters', params, keyArgs] as const
}

export function getUsersIdUserTransactionsclustersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdUserTransactionsclustersQueryKey>
  >({
    queryKey: getUsersIdUserTransactionsclustersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .transactionsclusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdUserTransactionsclusters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserTransactionsclustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdUserTransactionsclustersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdUserTransactionsclusters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdUserTransactionsclustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdUserTransactionsclustersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdUserTransactionsclustersMutationKey() {
  return ['users', '/users/{id_user}/transactionsclusters', 'POST'] as const
}

export function getPostUsersIdUserTransactionsclustersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUserTransactionsclustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).transactionsclusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdUserTransactionsclusters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['transactionsclusters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['transactionsclusters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdUserTransactionsclustersMutationOptions<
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

export function getPutUsersIdUserTransactionsclustersIdTransactionsclusterMutationKey() {
  return ['users', '/users/{id_user}/transactionsclusters/{id_transactionscluster}', 'PUT'] as const
}

export function getPutUsersIdUserTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['transactionsclusters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdUserTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .transactionsclusters(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdUserTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['transactionsclusters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['put']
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
    getPutUsersIdUserTransactionsclustersIdTransactionsclusterMutationOptions<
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

export function getDeleteUsersIdUserTransactionsclustersIdTransactionsclusterMutationKey() {
  return [
    'users',
    '/users/{id_user}/transactionsclusters/{id_transactionscluster}',
    'DELETE',
  ] as const
}

export function getDeleteUsersIdUserTransactionsclustersIdTransactionsclusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['transactionsclusters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdUserTransactionsclustersIdTransactionsclusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .transactionsclusters(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdUserTransactionsclustersIdTransactionscluster<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['transactionsclusters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['transactionsclusters']>['delete']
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
    getDeleteUsersIdUserTransactionsclustersIdTransactionsclusterMutationOptions<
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

export function getWebauthQueryKey() {
  return ['webauth', '/webauth'] as const
}

export function getWebauthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webauth.get>>['error'], null>,
>(options?: Parameters<typeof client.webauth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webauth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebauthQueryKey>
  >({
    queryKey: getWebauthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webauth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebauth<
  TData = Extract<Awaited<ReturnType<typeof client.webauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webauth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webauth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webauth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebauthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebauth<
  TData = Extract<Awaited<ReturnType<typeof client.webauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webauth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webauth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webauth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebauthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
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

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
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
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'DELETE'] as const
}

export function getDeleteWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.delete>[0]
      options?: Parameters<typeof client.webhooks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.delete>[0]
          options?: Parameters<typeof client.webhooks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksAuthQueryKey(options?: Parameters<typeof client.webhooks.auth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/auth', keyArgs] as const
}

export function getWebhooksAuthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.auth.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.auth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.auth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksAuthQueryKey>
  >({
    queryKey: getWebhooksAuthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksAuth<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.auth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksAuth<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.auth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksAuthMutationKey() {
  return ['webhooks', '/webhooks/auth', 'POST'] as const
}

export function getPostWebhooksAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.auth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.auth.post>[0]
      options?: Parameters<typeof client.webhooks.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.auth.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.auth.post>[0]
          options?: Parameters<typeof client.webhooks.auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksAuthMutationKey() {
  return ['webhooks', '/webhooks/auth', 'DELETE'] as const
}

export function getDeleteWebhooksAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.auth.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.auth.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.auth.delete>[0]
      options?: Parameters<typeof client.webhooks.auth.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.auth.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.auth.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.auth.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.auth.delete>[0]
          options?: Parameters<typeof client.webhooks.auth.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWebhooksAuthIdAuthMutationKey() {
  return ['webhooks', '/webhooks/auth/{id_auth}', 'PUT'] as const
}

export function getPutWebhooksAuthIdAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.auth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks.auth>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.auth>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksAuthIdAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.auth(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksAuthIdAuth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks.auth>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks.auth>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.auth>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksAuthIdAuthMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksAuthIdAuthMutationKey() {
  return ['webhooks', '/webhooks/auth/{id_auth}', 'POST'] as const
}

export function getPostWebhooksAuthIdAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.auth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks.auth>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.auth>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksAuthIdAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.auth(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksAuthIdAuth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks.auth>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks.auth>['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.auth>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksAuthIdAuthMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksAuthIdAuthMutationKey() {
  return ['webhooks', '/webhooks/auth/{id_auth}', 'DELETE'] as const
}

export function getDeleteWebhooksAuthIdAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.auth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.auth>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.auth>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksAuthIdAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.auth(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksAuthIdAuth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks.auth>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.auth>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks.auth>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.auth>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksAuthIdAuthMutationOptions<TError, TOnMutateResult>(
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

export function getPutWebhooksIdWebhookMutationKey() {
  return ['webhooks', '/webhooks/{id_webhook}', 'PUT'] as const
}

export function getPutWebhooksIdWebhookMutationOptions<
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
    mutationKey: getPutWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdWebhook<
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
  const mutationDefaults = getPutWebhooksIdWebhookMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksIdWebhookMutationKey() {
  return ['webhooks', '/webhooks/{id_webhook}', 'POST'] as const
}

export function getPostWebhooksIdWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIdWebhook<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksIdWebhookMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksIdWebhookMutationKey() {
  return ['webhooks', '/webhooks/{id_webhook}', 'DELETE'] as const
}

export function getDeleteWebhooksIdWebhookMutationOptions<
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
    mutationKey: getDeleteWebhooksIdWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksIdWebhook<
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
  const mutationDefaults = getDeleteWebhooksIdWebhookMutationOptions<TError, TOnMutateResult>(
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

export function getWebhooksIdWebhookAddToDataQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{id_webhook}/add_to_data', params, keyArgs] as const
}

export function getWebhooksIdWebhookAddToDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdWebhookAddToDataQueryKey>
  >({
    queryKey: getWebhooksIdWebhookAddToDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .add_to_data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIdWebhookAddToData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookAddToDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebhooksIdWebhookAddToDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksIdWebhookAddToData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookAddToDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksIdWebhookAddToDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWebhooksIdWebhookAddToDataMutationKey() {
  return ['webhooks', '/webhooks/{id_webhook}/add_to_data', 'POST'] as const
}

export function getPostWebhooksIdWebhookAddToDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIdWebhookAddToDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).add_to_data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIdWebhookAddToData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksIdWebhookAddToDataMutationOptions<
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

export function getDeleteWebhooksIdWebhookAddToDataMutationKey() {
  return ['webhooks', '/webhooks/{id_webhook}/add_to_data', 'DELETE'] as const
}

export function getDeleteWebhooksIdWebhookAddToDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdWebhookAddToDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).add_to_data.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksIdWebhookAddToData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['add_to_data']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksIdWebhookAddToDataMutationOptions<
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

export function getWebhooksIdWebhookAddToDataKeyQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{id_webhook}/add_to_data/{key}', params, params2, keyArgs] as const
}

export function getWebhooksIdWebhookAddToDataKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdWebhookAddToDataKeyQueryKey>
  >({
    queryKey: getWebhooksIdWebhookAddToDataKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .add_to_data(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIdWebhookAddToDataKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookAddToDataKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebhooksIdWebhookAddToDataKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksIdWebhookAddToDataKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookAddToDataKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksIdWebhookAddToDataKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWebhooksIdWebhookAddToDataKeyMutationKey() {
  return ['webhooks', '/webhooks/{id_webhook}/add_to_data/{key}', 'POST'] as const
}

export function getPostWebhooksIdWebhookAddToDataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIdWebhookAddToDataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).add_to_data(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIdWebhookAddToDataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['post']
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
  const mutationDefaults = getPostWebhooksIdWebhookAddToDataKeyMutationOptions<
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

export function getDeleteWebhooksIdWebhookAddToDataKeyMutationKey() {
  return ['webhooks', '/webhooks/{id_webhook}/add_to_data/{key}', 'DELETE'] as const
}

export function getDeleteWebhooksIdWebhookAddToDataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdWebhookAddToDataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .webhooks(params)
        .add_to_data(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksIdWebhookAddToDataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>['add_to_data']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.webhooks>['add_to_data']>['delete']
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
  const mutationDefaults = getDeleteWebhooksIdWebhookAddToDataKeyMutationOptions<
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

export function getWebhooksIdWebhookLogsQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{id_webhook}/logs', params, keyArgs] as const
}

export function getWebhooksIdWebhookLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdWebhookLogsQueryKey>
  >({
    queryKey: getWebhooksIdWebhookLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIdWebhookLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebhooksIdWebhookLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksIdWebhookLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdWebhookLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksIdWebhookLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
