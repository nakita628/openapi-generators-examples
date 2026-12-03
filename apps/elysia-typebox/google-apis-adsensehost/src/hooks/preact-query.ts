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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAdclientsKey() {
  return ['adclients'] as const
}

export function getAssociationsessionsKey() {
  return ['associationsessions'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getAccountsQueryKey(options: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsAccountIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}', params] as const
}

export function getAccountsAccountIdQueryOptions<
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
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountId<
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
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsAccountId<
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
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsAccountIdAdclientsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/adclients', params, keyArgs] as const
}

export function getAccountsAccountIdAdclientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdAdclients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdAdclientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdAdclients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdAdclientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdAdclientsAdClientIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}', params, params2] as const
}

export function getAccountsAccountIdAdclientsAdClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdAdclientsAdClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdAdclientsAdClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdAdclientsAdClientIdAdunits<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdAdclientsAdClientIdAdunits<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey() {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}/adunits', 'PUT'] as const
}

export function getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdAdclientsAdClientIdAdunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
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
  const mutationDefaults = getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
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

export function getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey() {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}/adunits', 'POST'] as const
}

export function getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdAdclientsAdClientIdAdunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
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
  const mutationDefaults = getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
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

export function getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey() {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}/adunits', 'PATCH'] as const
}

export function getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdAdclientsAdClientIdAdunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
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
  const mutationDefaults = getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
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

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
) {
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryOptions<TData, TError>(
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

export function getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationKey() {
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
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
    getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationOptions<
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

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
    >['adcode']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/adcode',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
    >['adcode']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
          >['adcode']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits(params3)
        .adcode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['adcode']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
      >['adcode']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryOptions<TData, TError>(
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

export function useSuspenseAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['adcode']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
      >['adcode']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryOptions<TData, TError>(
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

export function getAccountsAccountIdReportsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/reports', params, keyArgs] as const
}

export function getAccountsAccountIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdReportsQueryKey>
  >({
    queryKey: getAccountsAccountIdReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountsAccountIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdclientsQueryKey(options?: Parameters<typeof client.adclients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adclients', '/adclients', keyArgs] as const
}

export function getAdclientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adclients.get>>['error'], null>,
>(options?: Parameters<typeof client.adclients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsQueryKey>
  >({
    queryKey: getAdclientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.adclients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdclients<
  TData = Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adclients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adclients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdclientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdclients<
  TData = Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adclients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adclients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdclientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdclientsAdClientIdQueryKey(params: Parameters<typeof client.adclients>[0]) {
  return ['adclients', '/adclients/{adClientId}', params] as const
}

export function getAdclientsAdClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdQueryKey>
  >({
    queryKey: getAdclientsAdClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdclientsAdClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdclientsAdClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdclientsAdClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdclientsAdClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdclientsAdClientIdCustomchannelsQueryKey(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adclients', '/adclients/{adClientId}/customchannels', params, keyArgs] as const
}

export function getAdclientsAdClientIdCustomchannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdCustomchannelsQueryKey>
  >({
    queryKey: getAdclientsAdClientIdCustomchannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .customchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdclientsAdClientIdCustomchannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdCustomchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdclientsAdClientIdCustomchannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdclientsAdClientIdCustomchannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdCustomchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdclientsAdClientIdCustomchannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdclientsAdClientIdCustomchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/customchannels', 'PUT'] as const
}

export function getPutAdclientsAdClientIdCustomchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[0]
      options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdclientsAdClientIdCustomchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).customchannels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdclientsAdClientIdCustomchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[0]
          options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdclientsAdClientIdCustomchannelsMutationOptions<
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

export function getPostAdclientsAdClientIdCustomchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/customchannels', 'POST'] as const
}

export function getPostAdclientsAdClientIdCustomchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdclientsAdClientIdCustomchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).customchannels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdclientsAdClientIdCustomchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdclientsAdClientIdCustomchannelsMutationOptions<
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

export function getPatchAdclientsAdClientIdCustomchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/customchannels', 'PATCH'] as const
}

export function getPatchAdclientsAdClientIdCustomchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[0]
      options: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdclientsAdClientIdCustomchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).customchannels.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdclientsAdClientIdCustomchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[0]
          options: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdclientsAdClientIdCustomchannelsMutationOptions<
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

export function getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
) {
  return [
    'adclients',
    '/adclients/{adClientId}/customchannels/{customChannelId}',
    params,
    params2,
  ] as const
}

export function getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey>
  >({
    queryKey: getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .customchannels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdclientsAdClientIdCustomchannelsCustomChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdclientsAdClientIdCustomchannelsCustomChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationKey() {
  return [
    'adclients',
    '/adclients/{adClientId}/customchannels/{customChannelId}',
    'DELETE',
  ] as const
}

export function getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .adclients(params)
        .customchannels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdclientsAdClientIdCustomchannelsCustomChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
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
  const mutationDefaults = getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationOptions<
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

export function getAdclientsAdClientIdUrlchannelsQueryKey(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adclients', '/adclients/{adClientId}/urlchannels', params, keyArgs] as const
}

export function getAdclientsAdClientIdUrlchannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdUrlchannelsQueryKey>
  >({
    queryKey: getAdclientsAdClientIdUrlchannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .urlchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdclientsAdClientIdUrlchannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdUrlchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdclientsAdClientIdUrlchannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdclientsAdClientIdUrlchannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdUrlchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdclientsAdClientIdUrlchannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdclientsAdClientIdUrlchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/urlchannels', 'POST'] as const
}

export function getPostAdclientsAdClientIdUrlchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdclientsAdClientIdUrlchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).urlchannels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdclientsAdClientIdUrlchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdclientsAdClientIdUrlchannelsMutationOptions<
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

export function getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationKey() {
  return ['adclients', '/adclients/{adClientId}/urlchannels/{urlChannelId}', 'DELETE'] as const
}

export function getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['urlchannels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .adclients(params)
        .urlchannels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdclientsAdClientIdUrlchannelsUrlChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['urlchannels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']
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
  const mutationDefaults = getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationOptions<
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

export function getAssociationsessionsStartQueryKey(
  options: Parameters<typeof client.associationsessions.start.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associationsessions', '/associationsessions/start', keyArgs] as const
}

export function getAssociationsessionsStartQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.start.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associationsessions.start.get>>['error'], null>,
>(options: Parameters<typeof client.associationsessions.start.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.associationsessions.start.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsessionsStartQueryKey>
  >({
    queryKey: getAssociationsessionsStartQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.associationsessions.start.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssociationsessionsStart<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.start.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associationsessions.start.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.associationsessions.start.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsessionsStartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.associationsessions.start.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAssociationsessionsStartQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssociationsessionsStart<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.start.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associationsessions.start.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.associationsessions.start.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsessionsStartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.associationsessions.start.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAssociationsessionsStartQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssociationsessionsVerifyQueryKey(
  options: Parameters<typeof client.associationsessions.verify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associationsessions', '/associationsessions/verify', keyArgs] as const
}

export function getAssociationsessionsVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.associationsessions.verify.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsessionsVerifyQueryKey>
  >({
    queryKey: getAssociationsessionsVerifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.associationsessions.verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssociationsessionsVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsessionsVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.associationsessions.verify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAssociationsessionsVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssociationsessionsVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsessionsVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.associationsessions.verify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAssociationsessionsVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportsQueryKey(options: Parameters<typeof client.reports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports', keyArgs] as const
}

export function getReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(options: Parameters<typeof client.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsQueryKey>
  >({
    queryKey: getReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
