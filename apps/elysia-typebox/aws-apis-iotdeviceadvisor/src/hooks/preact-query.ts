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

export function getEndpointKey() {
  return ['endpoint'] as const
}

export function getSuiteDefinitionsKey() {
  return ['suiteDefinitions'] as const
}

export function getSuiteRunsKey() {
  return ['suiteRuns'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getSuiteDefinitionsQueryKey(
  options?: Parameters<typeof client.suiteDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteDefinitions', '/suiteDefinitions', keyArgs] as const
}

export function getSuiteDefinitionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(options?: Parameters<typeof client.suiteDefinitions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteDefinitionsQueryKey>
  >({
    queryKey: getSuiteDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suiteDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuiteDefinitions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuiteDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuiteDefinitions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuiteDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSuiteDefinitionsMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions', 'POST'] as const
}

export function getPostSuiteDefinitionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.suiteDefinitions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.suiteDefinitions.post>[0]
      options?: Parameters<typeof client.suiteDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuiteDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suiteDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuiteDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.suiteDefinitions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.suiteDefinitions.post>[0]
          options?: Parameters<typeof client.suiteDefinitions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSuiteDefinitionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuiteDefinitionsSuiteDefinitionIdQueryKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', params, keyArgs] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdQueryKey>
  >({
    queryKey: getSuiteDefinitionsSuiteDefinitionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suiteDefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuiteDefinitionsSuiteDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuiteDefinitionsSuiteDefinitionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuiteDefinitionsSuiteDefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuiteDefinitionsSuiteDefinitionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSuiteDefinitionsSuiteDefinitionIdMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', 'DELETE'] as const
}

export function getDeleteSuiteDefinitionsSuiteDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suiteDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuiteDefinitionsSuiteDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suiteDefinitions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuiteDefinitionsSuiteDefinitionIdMutationOptions<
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

export function getPatchSuiteDefinitionsSuiteDefinitionIdMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', 'PATCH'] as const
}

export function getPatchSuiteDefinitionsSuiteDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suiteDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSuiteDefinitionsSuiteDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suiteDefinitions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSuiteDefinitionsSuiteDefinitionIdMutationOptions<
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

export function getEndpointQueryKey(options?: Parameters<typeof client.endpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint', '/endpoint', keyArgs] as const
}

export function getEndpointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(options?: Parameters<typeof client.endpoint.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointQueryKey>
  >({
    queryKey: getEndpointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}',
    params,
    params2,
  ] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey>
  >({
    queryKey: getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suiteDefinitions(params)
        .suiteRuns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/report',
    params,
    params2,
  ] as const
}

export function getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey>
  >({
    queryKey: getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suiteDefinitions(params)
        .suiteRuns(params2)
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSuiteRunsQueryKey(options?: Parameters<typeof client.suiteRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteRuns', '/suiteRuns', keyArgs] as const
}

export function getSuiteRunsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(options?: Parameters<typeof client.suiteRuns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuiteRunsQueryKey>
  >({
    queryKey: getSuiteRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suiteRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuiteRuns<
  TData = Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuiteRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuiteRuns<
  TData = Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuiteRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suiteRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuiteRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}/suiteRuns', 'POST'] as const
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suiteDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suiteDefinitions(params).suiteRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuiteDefinitionsSuiteDefinitionIdSuiteRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsMutationOptions<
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

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationKey() {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/stop',
    'POST',
  ] as const
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .suiteDefinitions(params)
        .suiteRuns(params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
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
    getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopMutationOptions<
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
