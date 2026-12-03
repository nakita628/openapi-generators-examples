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

export function get_20141113Key() {
  return ['2014-11-13'] as const
}

export function get_20150331Key() {
  return ['2015-03-31'] as const
}

export function get_20160819Key() {
  return ['2016-08-19'] as const
}

export function get_20170331Key() {
  return ['2017-03-31'] as const
}

export function get_20171031Key() {
  return ['2017-10-31'] as const
}

export function get_20181031Key() {
  return ['2018-10-31'] as const
}

export function get_20190925Key() {
  return ['2019-09-25'] as const
}

export function get_20190930Key() {
  return ['2019-09-30'] as const
}

export function get_20200422Key() {
  return ['2020-04-22'] as const
}

export function get_20200630Key() {
  return ['2020-06-30'] as const
}

export function get_20210720Key() {
  return ['2021-07-20'] as const
}

export function get_20211031Key() {
  return ['2021-10-31'] as const
}

export function get_20211115Key() {
  return ['2021-11-15'] as const
}

export function get20181031LayersLayerNameVersionsVersionNumberPolicyQueryKey(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
) {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy',
    params,
    params2,
  ] as const
}

export function get20181031LayersLayerNameVersionsVersionNumberPolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
          >['policy']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20181031LayersLayerNameVersionsVersionNumberPolicyQueryKey>
  >({
    queryKey: get20181031LayersLayerNameVersionsVersionNumberPolicyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2018-10-31']
        .layers(params)
        .versions(params2)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20181031LayersLayerNameVersionsVersionNumberPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
              >['policy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersLayerNameVersionsVersionNumberPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20181031LayersLayerNameVersionsVersionNumberPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20181031LayersLayerNameVersionsVersionNumberPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
              >['policy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersLayerNameVersionsVersionNumberPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20181031LayersLayerNameVersionsVersionNumberPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20181031LayersLayerNameVersionsVersionNumberPolicyMutationKey() {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy',
    'POST',
  ] as const
}

export function getPost20181031LayersLayerNameVersionsVersionNumberPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
        >['policy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
          >['policy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
        >['policy']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
        >['policy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20181031LayersLayerNameVersionsVersionNumberPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2018-10-31']
        .layers(params)
        .versions(params2)
        .policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20181031LayersLayerNameVersionsVersionNumberPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
        >['policy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
              >['policy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['post']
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
  const mutationDefaults = getPost20181031LayersLayerNameVersionsVersionNumberPolicyMutationOptions<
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

export function get20150331FunctionsFunctionNamePolicyQueryKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/policy', params, keyArgs] as const
}

export function get20150331FunctionsFunctionNamePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331FunctionsFunctionNamePolicyQueryKey>
  >({
    queryKey: get20150331FunctionsFunctionNamePolicyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20150331FunctionsFunctionNamePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNamePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331FunctionsFunctionNamePolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331FunctionsFunctionNamePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNamePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331FunctionsFunctionNamePolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20150331FunctionsFunctionNamePolicyMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/policy', 'POST'] as const
}

export function getPost20150331FunctionsFunctionNamePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150331FunctionsFunctionNamePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150331FunctionsFunctionNamePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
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
  const mutationDefaults = getPost20150331FunctionsFunctionNamePolicyMutationOptions<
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

export function get20150331FunctionsFunctionNameAliasesQueryKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases', params, keyArgs] as const
}

export function get20150331FunctionsFunctionNameAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331FunctionsFunctionNameAliasesQueryKey>
  >({
    queryKey: get20150331FunctionsFunctionNameAliasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20150331FunctionsFunctionNameAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331FunctionsFunctionNameAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331FunctionsFunctionNameAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331FunctionsFunctionNameAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20150331FunctionsFunctionNameAliasesMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases', 'POST'] as const
}

export function getPost20150331FunctionsFunctionNameAliasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150331FunctionsFunctionNameAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150331FunctionsFunctionNameAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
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
  const mutationDefaults = getPost20150331FunctionsFunctionNameAliasesMutationOptions<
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

export function get20200422CodeSigningConfigsIndexQueryKey(
  options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-04-22', '/2020-04-22/code-signing-configs/', keyArgs] as const
}

export function get20200422CodeSigningConfigsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200422CodeSigningConfigsIndexQueryKey>
  >({
    queryKey: get20200422CodeSigningConfigsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-04-22']['code-signing-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20200422CodeSigningConfigsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200422CodeSigningConfigsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200422CodeSigningConfigsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200422CodeSigningConfigsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200422CodeSigningConfigsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200422CodeSigningConfigsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200422CodeSigningConfigsIndexMutationKey() {
  return ['2020-04-22', '/2020-04-22/code-signing-configs/', 'POST'] as const
}

export function getPost20200422CodeSigningConfigsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[0]
      options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200422CodeSigningConfigsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-04-22']['code-signing-configs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200422CodeSigningConfigsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[0]
          options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20200422CodeSigningConfigsIndexMutationOptions<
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

export function get20150331EventSourceMappingsIndexQueryKey(
  options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/event-source-mappings/', keyArgs] as const
}

export function get20150331EventSourceMappingsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331EventSourceMappingsIndexQueryKey>
  >({
    queryKey: get20150331EventSourceMappingsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']['event-source-mappings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20150331EventSourceMappingsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331EventSourceMappingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331EventSourceMappingsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331EventSourceMappingsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331EventSourceMappingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331EventSourceMappingsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20150331EventSourceMappingsIndexMutationKey() {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/', 'POST'] as const
}

export function getPost20150331EventSourceMappingsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[0]
      options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150331EventSourceMappingsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']['event-source-mappings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150331EventSourceMappingsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[0]
          options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150331EventSourceMappingsIndexMutationOptions<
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

export function getPost20150331FunctionsMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions', 'POST'] as const
}

export function getPost20150331FunctionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-03-31']['functions']['post']>[0]
      options?: Parameters<(typeof client)['2015-03-31']['functions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150331FunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31'].functions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150331Functions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2015-03-31']['functions']['post']>[0]
          options?: Parameters<(typeof client)['2015-03-31']['functions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150331FunctionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20211031FunctionsFunctionNameUrlQueryKey(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', params, keyArgs] as const
}

export function get20211031FunctionsFunctionNameUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20211031FunctionsFunctionNameUrlQueryKey>
  >({
    queryKey: get20211031FunctionsFunctionNameUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2021-10-31']
        .functions(params)
        .url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20211031FunctionsFunctionNameUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20211031FunctionsFunctionNameUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20211031FunctionsFunctionNameUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20211031FunctionsFunctionNameUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20211031FunctionsFunctionNameUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20211031FunctionsFunctionNameUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20211031FunctionsFunctionNameUrlMutationKey() {
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', 'PUT'] as const
}

export function getPut20211031FunctionsFunctionNameUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2021-10-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20211031FunctionsFunctionNameUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2021-10-31'].functions(params).url.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']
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
  const mutationDefaults = getPut20211031FunctionsFunctionNameUrlMutationOptions<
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

export function getPost20211031FunctionsFunctionNameUrlMutationKey() {
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', 'POST'] as const
}

export function getPost20211031FunctionsFunctionNameUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2021-10-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20211031FunctionsFunctionNameUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2021-10-31'].functions(params).url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']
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
  const mutationDefaults = getPost20211031FunctionsFunctionNameUrlMutationOptions<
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

export function getDelete20211031FunctionsFunctionNameUrlMutationKey() {
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', 'DELETE'] as const
}

export function getDelete20211031FunctionsFunctionNameUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2021-10-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20211031FunctionsFunctionNameUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2021-10-31'].functions(params).url.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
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
  const mutationDefaults = getDelete20211031FunctionsFunctionNameUrlMutationOptions<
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

export function get20150331FunctionsFunctionNameAliasesNameQueryKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
) {
  return [
    '2015-03-31',
    '/2015-03-31/functions/{FunctionName}/aliases/{Name}',
    params,
    params2,
  ] as const
}

export function get20150331FunctionsFunctionNameAliasesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331FunctionsFunctionNameAliasesNameQueryKey>
  >({
    queryKey: get20150331FunctionsFunctionNameAliasesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .aliases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20150331FunctionsFunctionNameAliasesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameAliasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331FunctionsFunctionNameAliasesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331FunctionsFunctionNameAliasesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameAliasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331FunctionsFunctionNameAliasesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20150331FunctionsFunctionNameAliasesNameMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases/{Name}', 'PUT'] as const
}

export function getPut20150331FunctionsFunctionNameAliasesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150331FunctionsFunctionNameAliasesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .aliases(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150331FunctionsFunctionNameAliasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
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
  const mutationDefaults = getPut20150331FunctionsFunctionNameAliasesNameMutationOptions<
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

export function getDelete20150331FunctionsFunctionNameAliasesNameMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases/{Name}', 'DELETE'] as const
}

export function getDelete20150331FunctionsFunctionNameAliasesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150331FunctionsFunctionNameAliasesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .aliases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150331FunctionsFunctionNameAliasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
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
  const mutationDefaults = getDelete20150331FunctionsFunctionNameAliasesNameMutationOptions<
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

export function get20200422CodeSigningConfigsCodeSigningConfigArnQueryKey(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
) {
  return ['2020-04-22', '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}', params] as const
}

export function get20200422CodeSigningConfigsCodeSigningConfigArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200422CodeSigningConfigsCodeSigningConfigArnQueryKey>
  >({
    queryKey: get20200422CodeSigningConfigsCodeSigningConfigArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-04-22']
        ['code-signing-configs'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200422CodeSigningConfigsCodeSigningConfigArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200422CodeSigningConfigsCodeSigningConfigArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200422CodeSigningConfigsCodeSigningConfigArnQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200422CodeSigningConfigsCodeSigningConfigArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200422CodeSigningConfigsCodeSigningConfigArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200422CodeSigningConfigsCodeSigningConfigArnQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20200422CodeSigningConfigsCodeSigningConfigArnMutationKey() {
  return ['2020-04-22', '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}', 'PUT'] as const
}

export function getPut20200422CodeSigningConfigsCodeSigningConfigArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200422CodeSigningConfigsCodeSigningConfigArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-04-22']
        ['code-signing-configs'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200422CodeSigningConfigsCodeSigningConfigArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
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
  const mutationDefaults = getPut20200422CodeSigningConfigsCodeSigningConfigArnMutationOptions<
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

export function getDelete20200422CodeSigningConfigsCodeSigningConfigArnMutationKey() {
  return [
    '2020-04-22',
    '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}',
    'DELETE',
  ] as const
}

export function getDelete20200422CodeSigningConfigsCodeSigningConfigArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200422CodeSigningConfigsCodeSigningConfigArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-04-22']
        ['code-signing-configs'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200422CodeSigningConfigsCodeSigningConfigArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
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
  const mutationDefaults = getDelete20200422CodeSigningConfigsCodeSigningConfigArnMutationOptions<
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

export function get20150331EventSourceMappingsUUIDQueryKey(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
) {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/{UUID}', params] as const
}

export function get20150331EventSourceMappingsUUIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331EventSourceMappingsUUIDQueryKey>
  >({
    queryKey: get20150331EventSourceMappingsUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']
        ['event-source-mappings'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20150331EventSourceMappingsUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331EventSourceMappingsUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331EventSourceMappingsUUIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331EventSourceMappingsUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331EventSourceMappingsUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331EventSourceMappingsUUIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20150331EventSourceMappingsUUIDMutationKey() {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/{UUID}', 'PUT'] as const
}

export function getPut20150331EventSourceMappingsUUIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150331EventSourceMappingsUUIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        ['event-source-mappings'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150331EventSourceMappingsUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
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
  const mutationDefaults = getPut20150331EventSourceMappingsUUIDMutationOptions<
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

export function getDelete20150331EventSourceMappingsUUIDMutationKey() {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/{UUID}', 'DELETE'] as const
}

export function getDelete20150331EventSourceMappingsUUIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150331EventSourceMappingsUUIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        ['event-source-mappings'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150331EventSourceMappingsUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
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
  const mutationDefaults = getDelete20150331EventSourceMappingsUUIDMutationOptions<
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

export function get20150331FunctionsFunctionNameQueryKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}', params, keyArgs] as const
}

export function get20150331FunctionsFunctionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331FunctionsFunctionNameQueryKey>
  >({
    queryKey: get20150331FunctionsFunctionNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20150331FunctionsFunctionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331FunctionsFunctionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331FunctionsFunctionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331FunctionsFunctionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20150331FunctionsFunctionNameMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}', 'DELETE'] as const
}

export function getDelete20150331FunctionsFunctionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150331FunctionsFunctionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31'].functions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150331FunctionsFunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20150331FunctionsFunctionNameMutationOptions<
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

export function get20200630FunctionsFunctionNameCodeSigningConfigQueryKey(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
) {
  return ['2020-06-30', '/2020-06-30/functions/{FunctionName}/code-signing-config', params] as const
}

export function get20200630FunctionsFunctionNameCodeSigningConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200630FunctionsFunctionNameCodeSigningConfigQueryKey>
  >({
    queryKey: get20200630FunctionsFunctionNameCodeSigningConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-06-30']
        .functions(params)
        ['code-signing-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200630FunctionsFunctionNameCodeSigningConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200630FunctionsFunctionNameCodeSigningConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200630FunctionsFunctionNameCodeSigningConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200630FunctionsFunctionNameCodeSigningConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200630FunctionsFunctionNameCodeSigningConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200630FunctionsFunctionNameCodeSigningConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20200630FunctionsFunctionNameCodeSigningConfigMutationKey() {
  return ['2020-06-30', '/2020-06-30/functions/{FunctionName}/code-signing-config', 'PUT'] as const
}

export function getPut20200630FunctionsFunctionNameCodeSigningConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-06-30']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200630FunctionsFunctionNameCodeSigningConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-06-30']
        .functions(params)
        ['code-signing-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200630FunctionsFunctionNameCodeSigningConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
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
  const mutationDefaults = getPut20200630FunctionsFunctionNameCodeSigningConfigMutationOptions<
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

export function getDelete20200630FunctionsFunctionNameCodeSigningConfigMutationKey() {
  return [
    '2020-06-30',
    '/2020-06-30/functions/{FunctionName}/code-signing-config',
    'DELETE',
  ] as const
}

export function getDelete20200630FunctionsFunctionNameCodeSigningConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-06-30']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200630FunctionsFunctionNameCodeSigningConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-06-30']
        .functions(params)
        ['code-signing-config'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200630FunctionsFunctionNameCodeSigningConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2020-06-30']['functions']
              >['code-signing-config']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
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
  const mutationDefaults = getDelete20200630FunctionsFunctionNameCodeSigningConfigMutationOptions<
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

export function getPut20171031FunctionsFunctionNameConcurrencyMutationKey() {
  return ['2017-10-31', '/2017-10-31/functions/{FunctionName}/concurrency', 'PUT'] as const
}

export function getPut20171031FunctionsFunctionNameConcurrencyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-10-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20171031FunctionsFunctionNameConcurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-10-31']
        .functions(params)
        .concurrency.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20171031FunctionsFunctionNameConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-10-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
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
  const mutationDefaults = getPut20171031FunctionsFunctionNameConcurrencyMutationOptions<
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

export function getDelete20171031FunctionsFunctionNameConcurrencyMutationKey() {
  return ['2017-10-31', '/2017-10-31/functions/{FunctionName}/concurrency', 'DELETE'] as const
}

export function getDelete20171031FunctionsFunctionNameConcurrencyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-10-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20171031FunctionsFunctionNameConcurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-10-31']
        .functions(params)
        .concurrency.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20171031FunctionsFunctionNameConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-10-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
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
  const mutationDefaults = getDelete20171031FunctionsFunctionNameConcurrencyMutationOptions<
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

export function get20190925FunctionsFunctionNameEventInvokeConfigQueryKey(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-25',
    '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    params,
    keyArgs,
  ] as const
}

export function get20190925FunctionsFunctionNameEventInvokeConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20190925FunctionsFunctionNameEventInvokeConfigQueryKey>
  >({
    queryKey: get20190925FunctionsFunctionNameEventInvokeConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2019-09-25']
        .functions(params)
        ['event-invoke-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20190925FunctionsFunctionNameEventInvokeConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190925FunctionsFunctionNameEventInvokeConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20190925FunctionsFunctionNameEventInvokeConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20190925FunctionsFunctionNameEventInvokeConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190925FunctionsFunctionNameEventInvokeConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20190925FunctionsFunctionNameEventInvokeConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20190925FunctionsFunctionNameEventInvokeConfigMutationKey() {
  return ['2019-09-25', '/2019-09-25/functions/{FunctionName}/event-invoke-config', 'PUT'] as const
}

export function getPut20190925FunctionsFunctionNameEventInvokeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2019-09-25']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20190925FunctionsFunctionNameEventInvokeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2019-09-25']
        .functions(params)
        ['event-invoke-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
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
  const mutationDefaults = getPut20190925FunctionsFunctionNameEventInvokeConfigMutationOptions<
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

export function getPost20190925FunctionsFunctionNameEventInvokeConfigMutationKey() {
  return ['2019-09-25', '/2019-09-25/functions/{FunctionName}/event-invoke-config', 'POST'] as const
}

export function getPost20190925FunctionsFunctionNameEventInvokeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2019-09-25']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20190925FunctionsFunctionNameEventInvokeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2019-09-25']
        .functions(params)
        ['event-invoke-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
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
  const mutationDefaults = getPost20190925FunctionsFunctionNameEventInvokeConfigMutationOptions<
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

export function getDelete20190925FunctionsFunctionNameEventInvokeConfigMutationKey() {
  return [
    '2019-09-25',
    '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    'DELETE',
  ] as const
}

export function getDelete20190925FunctionsFunctionNameEventInvokeConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2019-09-25']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20190925FunctionsFunctionNameEventInvokeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2019-09-25']
        .functions(params)
        ['event-invoke-config'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-25']['functions']
              >['event-invoke-config']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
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
  const mutationDefaults = getDelete20190925FunctionsFunctionNameEventInvokeConfigMutationOptions<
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

export function get20181031LayersLayerNameVersionsVersionNumberQueryKey(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
) {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}',
    params,
    params2,
  ] as const
}

export function get20181031LayersLayerNameVersionsVersionNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20181031LayersLayerNameVersionsVersionNumberQueryKey>
  >({
    queryKey: get20181031LayersLayerNameVersionsVersionNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2018-10-31']
        .layers(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20181031LayersLayerNameVersionsVersionNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersLayerNameVersionsVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20181031LayersLayerNameVersionsVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20181031LayersLayerNameVersionsVersionNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersLayerNameVersionsVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20181031LayersLayerNameVersionsVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20181031LayersLayerNameVersionsVersionNumberMutationKey() {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}',
    'DELETE',
  ] as const
}

export function getDelete20181031LayersLayerNameVersionsVersionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20181031LayersLayerNameVersionsVersionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2018-10-31']
        .layers(params)
        .versions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20181031LayersLayerNameVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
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
  const mutationDefaults = getDelete20181031LayersLayerNameVersionsVersionNumberMutationOptions<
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

export function get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryKey(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['2019-09-30']['functions']
    >['provisioned-concurrency#Qualifier']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    params,
    keyArgs,
  ] as const
}

export function get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['2019-09-30']['functions']
    >['provisioned-concurrency#Qualifier']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryKey>
  >({
    queryKey: get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2019-09-30']
        .functions(params)
        ['provisioned-concurrency#Qualifier'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#Qualifier']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#Qualifier']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationKey() {
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    'PUT',
  ] as const
}

export function getPut20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2019-09-30']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['put']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2019-09-30']
        .functions(params)
        ['provisioned-concurrency#Qualifier'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['put']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['put']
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
    getPut20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationOptions<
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

export function getDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationKey() {
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    'DELETE',
  ] as const
}

export function getDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2019-09-30']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2019-09-30']
        .functions(params)
        ['provisioned-concurrency#Qualifier'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['delete']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['delete']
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
    getDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierMutationOptions<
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

export function get20160819AccountSettingsIndexQueryKey() {
  return ['2016-08-19', '/2016-08-19/account-settings/'] as const
}

export function get20160819AccountSettingsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2016-08-19']['account-settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20160819AccountSettingsIndexQueryKey>
  >({
    queryKey: get20160819AccountSettingsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2016-08-19']['account-settings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20160819AccountSettingsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20160819AccountSettingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2016-08-19']['account-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20160819AccountSettingsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20160819AccountSettingsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20160819AccountSettingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2016-08-19']['account-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20160819AccountSettingsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20190930FunctionsFunctionNameConcurrencyQueryKey(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
) {
  return ['2019-09-30', '/2019-09-30/functions/{FunctionName}/concurrency', params] as const
}

export function get20190930FunctionsFunctionNameConcurrencyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20190930FunctionsFunctionNameConcurrencyQueryKey>
  >({
    queryKey: get20190930FunctionsFunctionNameConcurrencyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2019-09-30']
        .functions(params)
        .concurrency.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20190930FunctionsFunctionNameConcurrency<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190930FunctionsFunctionNameConcurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20190930FunctionsFunctionNameConcurrencyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20190930FunctionsFunctionNameConcurrency<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190930FunctionsFunctionNameConcurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20190930FunctionsFunctionNameConcurrencyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20150331FunctionsFunctionNameConfigurationQueryKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-03-31',
    '/2015-03-31/functions/{FunctionName}/configuration',
    params,
    keyArgs,
  ] as const
}

export function get20150331FunctionsFunctionNameConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331FunctionsFunctionNameConfigurationQueryKey>
  >({
    queryKey: get20150331FunctionsFunctionNameConfigurationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20150331FunctionsFunctionNameConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331FunctionsFunctionNameConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331FunctionsFunctionNameConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331FunctionsFunctionNameConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20150331FunctionsFunctionNameConfigurationMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/configuration', 'PUT'] as const
}

export function getPut20150331FunctionsFunctionNameConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150331FunctionsFunctionNameConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150331FunctionsFunctionNameConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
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
  const mutationDefaults = getPut20150331FunctionsFunctionNameConfigurationMutationOptions<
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

export function get20181031LayersFindLayerVersionArnQueryKey(
  options: Parameters<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2018-10-31', '/2018-10-31/layers#find=LayerVersion&Arn', keyArgs] as const
}

export function get20181031LayersFindLayerVersionArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20181031LayersFindLayerVersionArnQueryKey>
  >({
    queryKey: get20181031LayersFindLayerVersionArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2018-10-31']['layers#find=LayerVersion&Arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20181031LayersFindLayerVersionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersFindLayerVersionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20181031LayersFindLayerVersionArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20181031LayersFindLayerVersionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersFindLayerVersionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20181031LayersFindLayerVersionArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20210720FunctionsFunctionNameRuntimeManagementConfigQueryKey(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2021-07-20',
    '/2021-07-20/functions/{FunctionName}/runtime-management-config',
    params,
    keyArgs,
  ] as const
}

export function get20210720FunctionsFunctionNameRuntimeManagementConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20210720FunctionsFunctionNameRuntimeManagementConfigQueryKey>
  >({
    queryKey: get20210720FunctionsFunctionNameRuntimeManagementConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2021-07-20']
        .functions(params)
        ['runtime-management-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20210720FunctionsFunctionNameRuntimeManagementConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2021-07-20']['functions']
              >['runtime-management-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20210720FunctionsFunctionNameRuntimeManagementConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20210720FunctionsFunctionNameRuntimeManagementConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20210720FunctionsFunctionNameRuntimeManagementConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2021-07-20']['functions']
              >['runtime-management-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20210720FunctionsFunctionNameRuntimeManagementConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20210720FunctionsFunctionNameRuntimeManagementConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20210720FunctionsFunctionNameRuntimeManagementConfigMutationKey() {
  return [
    '2021-07-20',
    '/2021-07-20/functions/{FunctionName}/runtime-management-config',
    'PUT',
  ] as const
}

export function getPut20210720FunctionsFunctionNameRuntimeManagementConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2021-07-20']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20210720FunctionsFunctionNameRuntimeManagementConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2021-07-20']
        .functions(params)
        ['runtime-management-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20210720FunctionsFunctionNameRuntimeManagementConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2021-07-20']['functions']
              >['runtime-management-config']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['put']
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
    getPut20210720FunctionsFunctionNameRuntimeManagementConfigMutationOptions<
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

export function getPost20150331FunctionsFunctionNameInvocationsMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/invocations', 'POST'] as const
}

export function getPost20150331FunctionsFunctionNameInvocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150331FunctionsFunctionNameInvocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .invocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150331FunctionsFunctionNameInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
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
  const mutationDefaults = getPost20150331FunctionsFunctionNameInvocationsMutationOptions<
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

export function getPost20141113FunctionsFunctionNameInvokeAsyncIndexMutationKey() {
  return ['2014-11-13', '/2014-11-13/functions/{FunctionName}/invoke-async/', 'POST'] as const
}

export function getPost20141113FunctionsFunctionNameInvokeAsyncIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2014-11-13']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20141113FunctionsFunctionNameInvokeAsyncIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2014-11-13']
        .functions(params)
        ['invoke-async'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20141113FunctionsFunctionNameInvokeAsyncIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2014-11-13']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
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
  const mutationDefaults = getPost20141113FunctionsFunctionNameInvokeAsyncIndexMutationOptions<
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

export function getPost20211115FunctionsFunctionNameResponseStreamingInvocationsMutationKey() {
  return [
    '2021-11-15',
    '/2021-11-15/functions/{FunctionName}/response-streaming-invocations',
    'POST',
  ] as const
}

export function getPost20211115FunctionsFunctionNameResponseStreamingInvocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2021-11-15']['functions']
        >['response-streaming-invocations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2021-11-15']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2021-11-15']['functions']
          >['response-streaming-invocations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2021-11-15']['functions']
        >['response-streaming-invocations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2021-11-15']['functions']
        >['response-streaming-invocations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20211115FunctionsFunctionNameResponseStreamingInvocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2021-11-15']
        .functions(params)
        ['response-streaming-invocations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20211115FunctionsFunctionNameResponseStreamingInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2021-11-15']['functions']
        >['response-streaming-invocations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2021-11-15']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2021-11-15']['functions']
              >['response-streaming-invocations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2021-11-15']['functions']
            >['response-streaming-invocations']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2021-11-15']['functions']
            >['response-streaming-invocations']['post']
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
    getPost20211115FunctionsFunctionNameResponseStreamingInvocationsMutationOptions<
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

export function get20190925FunctionsFunctionNameEventInvokeConfigListQueryKey(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-25',
    '/2019-09-25/functions/{FunctionName}/event-invoke-config/list',
    params,
    keyArgs,
  ] as const
}

export function get20190925FunctionsFunctionNameEventInvokeConfigListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2019-09-25']['functions']
          >['event-invoke-config']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20190925FunctionsFunctionNameEventInvokeConfigListQueryKey>
  >({
    queryKey: get20190925FunctionsFunctionNameEventInvokeConfigListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2019-09-25']
        .functions(params)
        ['event-invoke-config'].list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20190925FunctionsFunctionNameEventInvokeConfigList<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-25']['functions']
              >['event-invoke-config']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190925FunctionsFunctionNameEventInvokeConfigListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20190925FunctionsFunctionNameEventInvokeConfigListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20190925FunctionsFunctionNameEventInvokeConfigList<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-25']['functions']
              >['event-invoke-config']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190925FunctionsFunctionNameEventInvokeConfigListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20190925FunctionsFunctionNameEventInvokeConfigListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20211031FunctionsFunctionNameUrlsQueryKey(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/urls', params, keyArgs] as const
}

export function get20211031FunctionsFunctionNameUrlsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20211031FunctionsFunctionNameUrlsQueryKey>
  >({
    queryKey: get20211031FunctionsFunctionNameUrlsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2021-10-31']
        .functions(params)
        .urls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20211031FunctionsFunctionNameUrls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20211031FunctionsFunctionNameUrlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20211031FunctionsFunctionNameUrlsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20211031FunctionsFunctionNameUrls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20211031FunctionsFunctionNameUrlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20211031FunctionsFunctionNameUrlsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20150331FunctionsIndexQueryKey(
  options?: Parameters<(typeof client)['2015-03-31']['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/', keyArgs] as const
}

export function get20150331FunctionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2015-03-31']['functions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331FunctionsIndexQueryKey>
  >({
    queryKey: get20150331FunctionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31'].functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20150331FunctionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-03-31']['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20150331FunctionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20150331FunctionsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-03-31']['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20150331FunctionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryKey(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-04-22',
    '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}/functions',
    params,
    keyArgs,
  ] as const
}

export function get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryKey>
  >({
    queryKey: get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-04-22']
        ['code-signing-configs'](params)
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200422CodeSigningConfigsCodeSigningConfigArnFunctions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200422CodeSigningConfigsCodeSigningConfigArnFunctions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20181031LayersLayerNameVersionsQueryKey(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2018-10-31', '/2018-10-31/layers/{LayerName}/versions', params, keyArgs] as const
}

export function get20181031LayersLayerNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20181031LayersLayerNameVersionsQueryKey>
  >({
    queryKey: get20181031LayersLayerNameVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2018-10-31']
        .layers(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20181031LayersLayerNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersLayerNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20181031LayersLayerNameVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20181031LayersLayerNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersLayerNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20181031LayersLayerNameVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20181031LayersLayerNameVersionsMutationKey() {
  return ['2018-10-31', '/2018-10-31/layers/{LayerName}/versions', 'POST'] as const
}

export function getPost20181031LayersLayerNameVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2018-10-31']['layers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20181031LayersLayerNameVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2018-10-31'].layers(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20181031LayersLayerNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']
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
  const mutationDefaults = getPost20181031LayersLayerNameVersionsMutationOptions<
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

export function get20181031LayersQueryKey(
  options?: Parameters<(typeof client)['2018-10-31']['layers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2018-10-31', '/2018-10-31/layers', keyArgs] as const
}

export function get20181031LayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2018-10-31']['layers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20181031LayersQueryKey>
  >({
    queryKey: get20181031LayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2018-10-31'].layers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20181031Layers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2018-10-31']['layers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20181031LayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20181031Layers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20181031LayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2018-10-31']['layers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20181031LayersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryKey(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['2019-09-30']['functions']
    >['provisioned-concurrency#List=ALL']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#List=ALL',
    params,
    keyArgs,
  ] as const
}

export function get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['2019-09-30']['functions']
    >['provisioned-concurrency#List=ALL']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#List=ALL']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryKey>
  >({
    queryKey: get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2019-09-30']
        .functions(params)
        ['provisioned-concurrency#List=ALL'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20190930FunctionsFunctionNameProvisionedConcurrencyListALL<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#List=ALL']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#List=ALL']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20190930FunctionsFunctionNameProvisionedConcurrencyListALL<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#List=ALL']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#List=ALL']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20190930FunctionsFunctionNameProvisionedConcurrencyListALLQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20170331TagsARNQueryKey(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
) {
  return ['2017-03-31', '/2017-03-31/tags/{ARN}', params] as const
}

export function get20170331TagsARNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170331TagsARNQueryKey>
  >({
    queryKey: get20170331TagsARNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-03-31']
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20170331TagsARN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170331TagsARNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170331TagsARNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170331TagsARN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170331TagsARNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170331TagsARNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20170331TagsARNMutationKey() {
  return ['2017-03-31', '/2017-03-31/tags/{ARN}', 'POST'] as const
}

export function getPost20170331TagsARNMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-03-31']['tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170331TagsARNMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-03-31'].tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170331TagsARN<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170331TagsARNMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150331FunctionsFunctionNameVersionsQueryKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/versions', params, keyArgs] as const
}

export function get20150331FunctionsFunctionNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150331FunctionsFunctionNameVersionsQueryKey>
  >({
    queryKey: get20150331FunctionsFunctionNameVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20150331FunctionsFunctionNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20150331FunctionsFunctionNameVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20150331FunctionsFunctionNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20150331FunctionsFunctionNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20150331FunctionsFunctionNameVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20150331FunctionsFunctionNameVersionsMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/versions', 'POST'] as const
}

export function getPost20150331FunctionsFunctionNameVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150331FunctionsFunctionNameVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150331FunctionsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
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
  const mutationDefaults = getPost20150331FunctionsFunctionNameVersionsMutationOptions<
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

export function getDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdMutationKey() {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy/{StatementId}',
    'DELETE',
  ] as const
}

export function getDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2018-10-31']
        .layers(params)
        .versions(params2)
        .policy(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
                >['policy']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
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
    getDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdMutationOptions<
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

export function getDelete20150331FunctionsFunctionNamePolicyStatementIdMutationKey() {
  return [
    '2015-03-31',
    '/2015-03-31/functions/{FunctionName}/policy/{StatementId}',
    'DELETE',
  ] as const
}

export function getDelete20150331FunctionsFunctionNamePolicyStatementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150331FunctionsFunctionNamePolicyStatementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31']
        .functions(params)
        .policy(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150331FunctionsFunctionNamePolicyStatementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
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
  const mutationDefaults = getDelete20150331FunctionsFunctionNamePolicyStatementIdMutationOptions<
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

export function getPut20150331FunctionsFunctionNameCodeMutationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/code', 'PUT'] as const
}

export function getPut20150331FunctionsFunctionNameCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-03-31']['functions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150331FunctionsFunctionNameCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-03-31'].functions(params).code.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150331FunctionsFunctionNameCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']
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
  const mutationDefaults = getPut20150331FunctionsFunctionNameCodeMutationOptions<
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
