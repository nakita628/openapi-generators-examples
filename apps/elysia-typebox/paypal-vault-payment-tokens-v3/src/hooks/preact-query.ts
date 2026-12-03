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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3VaultPaymentTokensQueryKey(
  options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/vault/payment-tokens', keyArgs] as const
}

export function getV3VaultPaymentTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3VaultPaymentTokensQueryKey>
  >({
    queryKey: getV3VaultPaymentTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.vault['payment-tokens'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3VaultPaymentTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3VaultPaymentTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3VaultPaymentTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3VaultPaymentTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3VaultPaymentTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3VaultPaymentTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3VaultPaymentTokensMutationKey() {
  return ['v3', '/v3/vault/payment-tokens', 'POST'] as const
}

export function getPostV3VaultPaymentTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[0]
      options?: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3VaultPaymentTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.vault['payment-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3VaultPaymentTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[0]
          options?: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3VaultPaymentTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3VaultPaymentTokensIdQueryKey(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
) {
  return ['v3', '/v3/vault/payment-tokens/{id}', params] as const
}

export function getV3VaultPaymentTokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3VaultPaymentTokensIdQueryKey>
  >({
    queryKey: getV3VaultPaymentTokensIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.vault['payment-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3VaultPaymentTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3VaultPaymentTokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3VaultPaymentTokensIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3VaultPaymentTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3VaultPaymentTokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3VaultPaymentTokensIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3VaultPaymentTokensIdMutationKey() {
  return ['v3', '/v3/vault/payment-tokens/{id}', 'DELETE'] as const
}

export function getDeleteV3VaultPaymentTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3VaultPaymentTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.vault['payment-tokens'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3VaultPaymentTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3VaultPaymentTokensIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3VaultSetupTokensMutationKey() {
  return ['v3', '/v3/vault/setup-tokens', 'POST'] as const
}

export function getPostV3VaultSetupTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[0]
      options?: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3VaultSetupTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.vault['setup-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3VaultSetupTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[0]
          options?: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3VaultSetupTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3VaultSetupTokensIdQueryKey(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
) {
  return ['v3', '/v3/vault/setup-tokens/{id}', params] as const
}

export function getV3VaultSetupTokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3VaultSetupTokensIdQueryKey>
  >({
    queryKey: getV3VaultSetupTokensIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.vault['setup-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3VaultSetupTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3VaultSetupTokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3VaultSetupTokensIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3VaultSetupTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3VaultSetupTokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3VaultSetupTokensIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
