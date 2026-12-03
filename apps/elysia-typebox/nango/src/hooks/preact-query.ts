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

export function getActionKey() {
  return ['action'] as const
}

export function getCatalogKey() {
  return ['catalog'] as const
}

export function getConnectKey() {
  return ['connect'] as const
}

export function getConnectionKey() {
  return ['connection'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getEnvironmentKey() {
  return ['environment'] as const
}

export function getEnvironmentVariablesKey() {
  return ['environment-variables'] as const
}

export function getEnvironmentsKey() {
  return ['environments'] as const
}

export function getFunctionsKey() {
  return ['functions'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getProxyKey() {
  return ['proxy'] as const
}

export function getRecordsKey() {
  return ['records'] as const
}

export function getScriptsKey() {
  return ['scripts'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getCatalogProvidersQueryKey(
  options?: Parameters<typeof client.catalog.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalog', '/catalog/providers', keyArgs] as const
}

export function getCatalogProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalog.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.catalog.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersQueryKey>
  >({
    queryKey: getCatalogProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalog.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatalogProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalog.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatalogProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCatalogProvidersProviderQueryKey(
  params: Parameters<typeof client.catalog.providers>[0],
) {
  return ['catalog', '/catalog/providers/{provider}', params] as const
}

export function getCatalogProvidersProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: Parameters<ReturnType<typeof client.catalog.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersProviderQueryKey>
  >({
    queryKey: getCatalogProvidersProviderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogProvidersProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogProvidersProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogProvidersProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogProvidersProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogProvidersProviderFunctionsQueryKey(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalog', '/catalog/providers/{provider}/functions', params, keyArgs] as const
}

export function getCatalogProvidersProviderFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersProviderFunctionsQueryKey>
  >({
    queryKey: getCatalogProvidersProviderFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog
        .providers(params)
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogProvidersProviderFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogProvidersProviderFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogProvidersProviderFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogProvidersProviderFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogProvidersProviderFunctionsNameQueryKey(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalog',
    '/catalog/providers/{provider}/functions/{name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCatalogProvidersProviderFunctionsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogProvidersProviderFunctionsNameQueryKey>
  >({
    queryKey: getCatalogProvidersProviderFunctionsNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog
        .providers(params)
        .functions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogProvidersProviderFunctionsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderFunctionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogProvidersProviderFunctionsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogProvidersProviderFunctionsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogProvidersProviderFunctionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogProvidersProviderFunctionsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProvidersQueryKey() {
  return ['providers', '/providers'] as const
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
    queryKey: getProvidersQueryKey(),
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

export function getProvidersProviderQueryKey(params: Parameters<typeof client.providers>[0]) {
  return ['providers', '/providers/{provider}', params] as const
}

export function getProvidersProviderQueryOptions<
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
    ReturnType<typeof getProvidersProviderQueryKey>
  >({
    queryKey: getProvidersProviderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProvider<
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
        ReturnType<typeof getProvidersProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvidersProviderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProvidersProvider<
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
        ReturnType<typeof getProvidersProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvidersProviderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProvidersProviderTemplatesQueryKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{provider}/templates', params] as const
}

export function getProvidersProviderTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderTemplatesQueryKey>
  >({
    queryKey: getProvidersProviderTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsQueryKey() {
  return ['integrations', '/integrations'] as const
}

export function getIntegrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsQueryKey>
  >({
    queryKey: getIntegrationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIntegrationsMutationKey() {
  return ['integrations', '/integrations', 'POST'] as const
}

export function getPostIntegrationsMutationOptions<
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
    mutationKey: getPostIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrations<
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
  const mutationDefaults = getPostIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIntegrationsQuickstartMutationKey() {
  return ['integrations', '/integrations/quickstart', 'POST'] as const
}

export function getPostIntegrationsQuickstartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.quickstart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.quickstart.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.quickstart.post>[0]
      options?: Parameters<typeof client.integrations.quickstart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsQuickstartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.quickstart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrationsQuickstart<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.quickstart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.integrations.quickstart.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.quickstart.post>[0]
          options?: Parameters<typeof client.integrations.quickstart.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationsQuickstartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsUniqueKeyQueryKey(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/{uniqueKey}', params, keyArgs] as const
}

export function getIntegrationsUniqueKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsUniqueKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsUniqueKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsUniqueKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsUniqueKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIntegrationsUniqueKeyMutationKey() {
  return ['integrations', '/integrations/{uniqueKey}', 'DELETE'] as const
}

export function getDeleteIntegrationsUniqueKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsUniqueKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIntegrationsUniqueKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPatchIntegrationsUniqueKeyMutationKey() {
  return ['integrations', '/integrations/{uniqueKey}', 'PATCH'] as const
}

export function getPatchIntegrationsUniqueKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIntegrationsUniqueKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIntegrationsUniqueKeyMutationOptions<TError, TOnMutateResult>(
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

export function getIntegrationsUniqueKeyFunctionsQueryKey(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/{uniqueKey}/functions', params, keyArgs] as const
}

export function getIntegrationsUniqueKeyFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyFunctionsQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsUniqueKeyFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsUniqueKeyFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsUniqueKeyFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsUniqueKeyFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsUniqueKeyFunctionsNameQueryKey(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'integrations',
    '/integrations/{uniqueKey}/functions/{name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getIntegrationsUniqueKeyFunctionsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyFunctionsNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .functions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsUniqueKeyFunctionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsUniqueKeyFunctionsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsUniqueKeyFunctionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsUniqueKeyFunctionsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIntegrationsUniqueKeyFunctionsNameMutationKey() {
  return ['integrations', '/integrations/{uniqueKey}/functions/{name}', 'DELETE'] as const
}

export function getDeleteIntegrationsUniqueKeyFunctionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsUniqueKeyFunctionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .integrations(params)
        .functions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntegrationsUniqueKeyFunctionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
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
  const mutationDefaults = getDeleteIntegrationsUniqueKeyFunctionsNameMutationOptions<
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

export function getIntegrationsUniqueKeyFunctionsNameCodeQueryKey(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'integrations',
    '/integrations/{uniqueKey}/functions/{name}/code',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getIntegrationsUniqueKeyFunctionsNameCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameCodeQueryKey>
  >({
    queryKey: getIntegrationsUniqueKeyFunctionsNameCodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .functions(params2)
        .code.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsUniqueKeyFunctionsNameCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsUniqueKeyFunctionsNameCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsUniqueKeyFunctionsNameCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsUniqueKeyFunctionsNameCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsUniqueKeyFunctionsNameCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionQueryKey(options?: Parameters<typeof client.connection.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connection', '/connection', keyArgs] as const
}

export function getConnectionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connection.get>>['error'], null>,
>(options?: Parameters<typeof client.connection.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionQueryKey>
  >({
    queryKey: getConnectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnection<
  TData = Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connection.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnection<
  TData = Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connection.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConnectionMutationKey() {
  return ['connection', '/connection', 'POST'] as const
}

export function getPostConnectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connection.post>[0]
      options?: Parameters<typeof client.connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnection<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connection.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connection.post>[0]
          options?: Parameters<typeof client.connection.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionConnectionIdQueryKey(
  params: Parameters<typeof client.connection>[0],
  options: Parameters<ReturnType<typeof client.connection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connection', '/connection/{connectionId}', params, keyArgs] as const
}

export function getConnectionConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connection>[0],
  options: Parameters<ReturnType<typeof client.connection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionConnectionIdQueryKey>
  >({
    queryKey: getConnectionConnectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connection(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connection>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConnectionConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connection>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConnectionConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteConnectionConnectionIdMutationKey() {
  return ['connection', '/connection/{connectionId}', 'DELETE'] as const
}

export function getDeleteConnectionConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connection>['delete']>[0]
      options: Parameters<ReturnType<typeof client.connection>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connection>['delete']>[0]
          options: Parameters<ReturnType<typeof client.connection>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConnectionConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostConnectionMetadataMutationKey() {
  return ['connection', '/connection/metadata', 'POST'] as const
}

export function getPostConnectionMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connection.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connection.metadata.post>[0]
      options?: Parameters<typeof client.connection.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectionMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connection.metadata.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connection.metadata.post>[0]
          options?: Parameters<typeof client.connection.metadata.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchConnectionMetadataMutationKey() {
  return ['connection', '/connection/metadata', 'PATCH'] as const
}

export function getPatchConnectionMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connection.metadata.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connection.metadata.patch>[0]
      options?: Parameters<typeof client.connection.metadata.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection.metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConnectionMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connection.metadata.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connection.metadata.patch>[0]
          options?: Parameters<typeof client.connection.metadata.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchConnectionMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectionConnectionIdMetadataMutationKey() {
  return ['connection', '/connection/{connectionId}/metadata', 'POST'] as const
}

export function getPostConnectionConnectionIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[0]
      options: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionConnectionIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectionConnectionIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[0]
          options: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionConnectionIdMetadataMutationOptions<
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

export function getPatchConnectionConnectionIdMetadataMutationKey() {
  return ['connection', '/connection/{connectionId}/metadata', 'PATCH'] as const
}

export function getPatchConnectionConnectionIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[0]
      options: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionConnectionIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connection(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConnectionConnectionIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[0]
          options: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchConnectionConnectionIdMetadataMutationOptions<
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

export function getPostConnectionsMutationKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function getPostConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.post>[0]
          options?: Parameters<typeof client.connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdQueryKey(
  params: Parameters<typeof client.connections>[0],
  options: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/{connectionId}', params, keyArgs] as const
}

export function getConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connectionId}', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
          options: Parameters<ReturnType<typeof client.connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connectionId}', 'PATCH'] as const
}

export function getPatchConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
      options: Parameters<ReturnType<typeof client.connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
          options: Parameters<ReturnType<typeof client.connections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostConnectionsMetadataMutationKey() {
  return ['connections', '/connections/metadata', 'POST'] as const
}

export function getPostConnectionsMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.metadata.post>[0]
      options?: Parameters<typeof client.connections.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectionsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connections.metadata.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connections.metadata.post>[0]
          options?: Parameters<typeof client.connections.metadata.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionsMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchConnectionsMetadataMutationKey() {
  return ['connections', '/connections/metadata', 'PATCH'] as const
}

export function getPatchConnectionsMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.metadata.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.metadata.patch>[0]
      options?: Parameters<typeof client.connections.metadata.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConnectionsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connections.metadata.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connections.metadata.patch>[0]
          options?: Parameters<typeof client.connections.metadata.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchConnectionsMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScriptsConfigQueryKey(
  options?: Parameters<typeof client.scripts.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/config', keyArgs] as const
}

export function getScriptsConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.config.get>>['error'], null>,
>(options?: Parameters<typeof client.scripts.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsConfigQueryKey>
  >({
    queryKey: getScriptsConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsConfig<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScriptsConfig<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFunctionsCompileMutationKey() {
  return ['functions', '/functions/compile', 'POST'] as const
}

export function getPostFunctionsCompileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.compile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.compile.post>[0]
      options?: Parameters<typeof client.functions.compile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsCompileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.compile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsCompile<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.functions.compile.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.functions.compile.post>[0]
          options?: Parameters<typeof client.functions.compile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsCompileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFunctionsDryrunsMutationKey() {
  return ['functions', '/functions/dryruns', 'POST'] as const
}

export function getPostFunctionsDryrunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.dryruns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.dryruns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.dryruns.post>[0]
      options?: Parameters<typeof client.functions.dryruns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsDryrunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.dryruns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsDryruns<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.dryruns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.functions.dryruns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.functions.dryruns.post>[0]
          options?: Parameters<typeof client.functions.dryruns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsDryrunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFunctionsDryrunsIdQueryKey(
  params: Parameters<typeof client.functions.dryruns>[0],
) {
  return ['functions', '/functions/dryruns/{id}', params] as const
}

export function getFunctionsDryrunsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.dryruns>[0],
  options?: Parameters<ReturnType<typeof client.functions.dryruns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsDryrunsIdQueryKey>
  >({
    queryKey: getFunctionsDryrunsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions
        .dryruns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsDryrunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.dryruns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsDryrunsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions.dryruns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFunctionsDryrunsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFunctionsDryrunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.dryruns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsDryrunsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions.dryruns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFunctionsDryrunsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFunctionsDeploymentsMutationKey() {
  return ['functions', '/functions/deployments', 'POST'] as const
}

export function getPostFunctionsDeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.deployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.deployments.post>[0]
      options?: Parameters<typeof client.functions.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.functions.deployments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.functions.deployments.post>[0]
          options?: Parameters<typeof client.functions.deployments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsDeploymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFunctionsDeploymentsIdQueryKey(
  params: Parameters<typeof client.functions.deployments>[0],
) {
  return ['functions', '/functions/deployments/{id}', params] as const
}

export function getFunctionsDeploymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.deployments>[0],
  options?: Parameters<ReturnType<typeof client.functions.deployments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsDeploymentsIdQueryKey>
  >({
    queryKey: getFunctionsDeploymentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions
        .deployments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsDeploymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsDeploymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsDeploymentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsDeploymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsDeploymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsDeploymentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecordsQueryKey(options: Parameters<typeof client.records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records', keyArgs] as const
}

export function getRecordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(options: Parameters<typeof client.records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordsQueryKey>
  >({
    queryKey: getRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecords<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecords<
  TData = Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchRecordsPruneMutationKey() {
  return ['records', '/records/prune', 'PATCH'] as const
}

export function getPatchRecordsPruneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.records.prune.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.records.prune.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.records.prune.patch>[0]
      options: Parameters<typeof client.records.prune.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRecordsPruneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.records.prune.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRecordsPrune<
  TError = Exclude<Awaited<ReturnType<typeof client.records.prune.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.records.prune.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.records.prune.patch>[0]
          options: Parameters<typeof client.records.prune.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRecordsPruneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncTriggerMutationKey() {
  return ['sync', '/sync/trigger', 'POST'] as const
}

export function getPostSyncTriggerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.trigger.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.trigger.post>[0]
      options?: Parameters<typeof client.sync.trigger.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.trigger.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.trigger.post>[0]
          options?: Parameters<typeof client.sync.trigger.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncTriggerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncStartMutationKey() {
  return ['sync', '/sync/start', 'POST'] as const
}

export function getPostSyncStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.start.post>[0]
      options?: Parameters<typeof client.sync.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncStart<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.start.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.start.post>[0]
          options?: Parameters<typeof client.sync.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncPauseMutationKey() {
  return ['sync', '/sync/pause', 'POST'] as const
}

export function getPostSyncPauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.pause.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.pause.post>[0]
      options?: Parameters<typeof client.sync.pause.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncPause<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.pause.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.pause.post>[0]
          options?: Parameters<typeof client.sync.pause.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncPauseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncStatusQueryKey(options: Parameters<typeof client.sync.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/status', keyArgs] as const
}

export function getSyncStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.status.get>>['error'], null>,
>(options: Parameters<typeof client.sync.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSyncStatusQueryKey>
  >({
    queryKey: getSyncStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSyncStatus<
  TData = Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSyncStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sync.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSyncStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSyncStatus<
  TData = Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSyncStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sync.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSyncStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSyncNameVariantVariantMutationKey() {
  return ['sync', '/sync/{name}/variant/{variant}', 'POST'] as const
}

export function getPostSyncNameVariantVariantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncNameVariantVariantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync(params).variant(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncNameVariantVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncNameVariantVariantMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSyncNameVariantVariantMutationKey() {
  return ['sync', '/sync/{name}/variant/{variant}', 'DELETE'] as const
}

export function getDeleteSyncNameVariantVariantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSyncNameVariantVariantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync(params).variant(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSyncNameVariantVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSyncNameVariantVariantMutationOptions<TError, TOnMutateResult>(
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

export function getActionActionIdQueryKey(params: Parameters<typeof client.action>[0]) {
  return ['action', '/action/{actionId}', params] as const
}

export function getActionActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.action>[0],
  options?: Parameters<ReturnType<typeof client.action>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionActionIdQueryKey>
  >({
    queryKey: getActionActionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .action(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.action>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.action>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionActionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.action>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.action>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionActionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSyncUpdateConnectionFrequencyMutationKey() {
  return ['sync', '/sync/update-connection-frequency', 'PUT'] as const
}

export function getPutSyncUpdateConnectionFrequencyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[0]
      options?: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSyncUpdateConnectionFrequencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync['update-connection-frequency'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSyncUpdateConnectionFrequency<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[0]
          options?: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSyncUpdateConnectionFrequencyMutationOptions<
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

export function getPostConnectionsConnectionIdToolsNameCallsMutationKey() {
  return ['connections', '/connections/{connectionId}/tools/{name}/calls', 'POST'] as const
}

export function getPostConnectionsConnectionIdToolsNameCallsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['tools']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsConnectionIdToolsNameCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .connections(params)
        .tools(params2)
        .calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectionsConnectionIdToolsNameCalls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['tools']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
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
  const mutationDefaults = getPostConnectionsConnectionIdToolsNameCallsMutationOptions<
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

export function getPostActionTriggerMutationKey() {
  return ['action', '/action/trigger', 'POST'] as const
}

export function getPostActionTriggerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.action.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.action.trigger.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.action.trigger.post>[0]
      options: Parameters<typeof client.action.trigger.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action.trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.action.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.action.trigger.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.action.trigger.post>[0]
          options: Parameters<typeof client.action.trigger.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTriggerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsQueryKey(options?: Parameters<typeof client.environments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments', keyArgs] as const
}

export function getEnvironmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(options?: Parameters<typeof client.environments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsQueryKey>
  >({
    queryKey: getEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEnvironmentsMutationKey() {
  return ['environments', '/environments', 'POST'] as const
}

export function getPostEnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.environments.post>[0]
      options?: Parameters<typeof client.environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.environments.post>[0]
          options?: Parameters<typeof client.environments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnvironmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsEnvironmentUuidQueryKey(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments/{environmentUuid}', params, keyArgs] as const
}

export function getEnvironmentsEnvironmentUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentUuidQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentUuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironmentsEnvironmentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvironmentsEnvironmentUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvironmentsEnvironmentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvironmentsEnvironmentUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEnvironmentsEnvironmentUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEnvironmentsEnvironmentUuidMutationOptions<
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

export function getPatchEnvironmentsEnvironmentUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}', 'PATCH'] as const
}

export function getPatchEnvironmentsEnvironmentUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvironmentsEnvironmentUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEnvironmentsEnvironmentUuidMutationOptions<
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

export function getEnvironmentsEnvironmentUuidApiKeysQueryKey(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments/{environmentUuid}/api-keys', params, keyArgs] as const
}

export function getEnvironmentsEnvironmentUuidApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentUuidApiKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironmentsEnvironmentUuidApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvironmentsEnvironmentUuidApiKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvironmentsEnvironmentUuidApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvironmentsEnvironmentUuidApiKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEnvironmentsEnvironmentUuidApiKeysMutationKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys', 'POST'] as const
}

export function getPostEnvironmentsEnvironmentUuidApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsEnvironmentUuidApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params)['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvironmentsEnvironmentUuidApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnvironmentsEnvironmentUuidApiKeysMutationOptions<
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

export function getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
) {
  return [
    'environments',
    '/environments/{environmentUuid}/api-keys/{keyUuid}',
    params,
    params2,
  ] as const
}

export function getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvironmentsEnvironmentUuidApiKeysKeyUuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys/{keyUuid}', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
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
  const mutationDefaults = getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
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

export function getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys/{keyUuid}', 'PATCH'] as const
}

export function getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .environments(params)
        ['api-keys'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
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
  const mutationDefaults = getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidMutationOptions<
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

export function getEnvironmentVariablesQueryKey() {
  return ['environment-variables', '/environment-variables'] as const
}

export function getEnvironmentVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['environment-variables']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentVariablesQueryKey>
  >({
    queryKey: getEnvironmentVariablesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['environment-variables'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironmentVariables<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['environment-variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnvironmentVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnvironmentVariables<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['environment-variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnvironmentVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEnvironmentWebhookSigningKeyRotateMutationKey() {
  return ['environment', '/environment/webhook-signing-key/rotate', 'POST'] as const
}

export function getPostEnvironmentWebhookSigningKeyRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[0]
      options?: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentWebhookSigningKeyRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environment['webhook-signing-key'].rotate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvironmentWebhookSigningKeyRotate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[0]
          options?: Parameters<
            (typeof client.environment)['webhook-signing-key']['rotate']['post']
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
  const mutationDefaults = getPostEnvironmentWebhookSigningKeyRotateMutationOptions<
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

export function getProxyAnyPathQueryKey(
  params: Parameters<typeof client.proxy>[0],
  options: Parameters<ReturnType<typeof client.proxy>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proxy', '/proxy/{anyPath}', params, keyArgs] as const
}

export function getProxyAnyPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options: Parameters<ReturnType<typeof client.proxy>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProxyAnyPathQueryKey>
  >({
    queryKey: getProxyAnyPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .proxy(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProxyAnyPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProxyAnyPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.proxy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getProxyAnyPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProxyAnyPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProxyAnyPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.proxy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getProxyAnyPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'PUT'] as const
}

export function getPutProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proxy>['put']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.proxy>['put']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProxyAnyPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'POST'] as const
}

export function getPostProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proxy>['post']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.proxy>['post']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProxyAnyPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'DELETE'] as const
}

export function getDeleteProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.proxy>['delete']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.proxy>['delete']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProxyAnyPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchProxyAnyPathMutationKey() {
  return ['proxy', '/proxy/{anyPath}', 'PATCH'] as const
}

export function getPatchProxyAnyPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.proxy>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proxy>['patch']>[0]
      options: Parameters<ReturnType<typeof client.proxy>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProxyAnyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proxy(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.proxy>['patch']>[0]
          options: Parameters<ReturnType<typeof client.proxy>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProxyAnyPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectSessionsMutationKey() {
  return ['connect', '/connect/sessions', 'POST'] as const
}

export function getPostConnectSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connect.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connect.sessions.post>[0]
      options?: Parameters<typeof client.connect.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connect.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connect.sessions.post>[0]
          options?: Parameters<typeof client.connect.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnectSessionsReconnectMutationKey() {
  return ['connect', '/connect/sessions/reconnect', 'POST'] as const
}

export function getPostConnectSessionsReconnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.connect.sessions.reconnect.post>[0]
      options?: Parameters<typeof client.connect.sessions.reconnect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectSessionsReconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect.sessions.reconnect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectSessionsReconnect<
  TError = Exclude<
    Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.connect.sessions.reconnect.post>[0]
          options?: Parameters<typeof client.connect.sessions.reconnect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectSessionsReconnectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectSessionQueryKey() {
  return ['connect', '/connect/session'] as const
}

export function getConnectSessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.get>>['error'], null>,
>(options?: Parameters<typeof client.connect.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectSessionQueryKey>
  >({
    queryKey: getConnectSessionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connect.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectSession<
  TData = Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connect.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectSession<
  TData = Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connect.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteConnectSessionMutationKey() {
  return ['connect', '/connect/session', 'DELETE'] as const
}

export function getDeleteConnectSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connect.session.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.connect.session.delete>[0]
      options?: Parameters<typeof client.connect.session.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect.session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectSession<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connect.session.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.connect.session.delete>[0]
          options?: Parameters<typeof client.connect.session.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConnectSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
