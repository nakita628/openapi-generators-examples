import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getConnectorKey() {
  return ['connector'] as const
}

export function getConnectorApisQueryKey(options: Parameters<typeof client.connector.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connector', '/connector/apis', keyArgs] as const
}

export function getConnectorApisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.apis.get>>['error'], null>,
>(options: Parameters<typeof client.connector.apis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorApisQueryKey>
  >({
    queryKey: getConnectorApisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector.apis.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorApis<
  TData = Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.apis.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConnectorApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectorApis<
  TData = Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.apis.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConnectorApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectorApisIdQueryKey(params: Parameters<typeof client.connector.apis>[0]) {
  return ['connector', '/connector/apis/{id}', params] as const
}

export function getConnectorApisIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  options: Parameters<ReturnType<typeof client.connector.apis>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorApisIdQueryKey>
  >({
    queryKey: getConnectorApisIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector
        .apis(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorApisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connector.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConnectorApisIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectorApisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connector.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConnectorApisIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectorApisIdResourcesResourceIdQueryKey(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
) {
  return ['connector', '/connector/apis/{id}/resources/{resource_id}', params, params2] as const
}

export function getConnectorApisIdResourcesResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorApisIdResourcesResourceIdQueryKey>
  >({
    queryKey: getConnectorApisIdResourcesResourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector
        .apis(params)
        .resources(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorApisIdResourcesResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisIdResourcesResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConnectorApisIdResourcesResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorApisIdResourcesResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisIdResourcesResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConnectorApisIdResourcesResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectorApisIdResourcesResourceIdCoverageQueryKey(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
) {
  return [
    'connector',
    '/connector/apis/{id}/resources/{resource_id}/coverage',
    params,
    params2,
  ] as const
}

export function getConnectorApisIdResourcesResourceIdCoverageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorApisIdResourcesResourceIdCoverageQueryKey>
  >({
    queryKey: getConnectorApisIdResourcesResourceIdCoverageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector
        .apis(params)
        .resources(params2)
        .coverage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorApisIdResourcesResourceIdCoverage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisIdResourcesResourceIdCoverageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConnectorApisIdResourcesResourceIdCoverageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorApisIdResourcesResourceIdCoverage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.apis>[0],
  params2: Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorApisIdResourcesResourceIdCoverageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConnectorApisIdResourcesResourceIdCoverageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectorConnectorsQueryKey(
  options: Parameters<typeof client.connector.connectors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connector', '/connector/connectors', keyArgs] as const
}

export function getConnectorConnectorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.connector.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.connectors.get>>['error'], null>,
>(options: Parameters<typeof client.connector.connectors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connector.connectors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorConnectorsQueryKey>
  >({
    queryKey: getConnectorConnectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector.connectors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorConnectors<
  TData = Extract<
    Awaited<ReturnType<typeof client.connector.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.connectors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.connector.connectors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConnectorConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectorConnectors<
  TData = Extract<
    Awaited<ReturnType<typeof client.connector.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.connectors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.connector.connectors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConnectorConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectorConnectorsIdQueryKey(
  params: Parameters<typeof client.connector.connectors>[0],
) {
  return ['connector', '/connector/connectors/{id}', params] as const
}

export function getConnectorConnectorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  options: Parameters<ReturnType<typeof client.connector.connectors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorConnectorsIdQueryKey>
  >({
    queryKey: getConnectorConnectorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector
        .connectors(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connector.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConnectorConnectorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connector.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConnectorConnectorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectorConnectorsIdDocsDocIdQueryKey(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0],
) {
  return ['connector', '/connector/connectors/{id}/docs/{doc_id}', params, params2] as const
}

export function getConnectorConnectorsIdDocsDocIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorConnectorsIdDocsDocIdQueryKey>
  >({
    queryKey: getConnectorConnectorsIdDocsDocIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector
        .connectors(params)
        .docs(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorConnectorsIdDocsDocId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsIdDocsDocIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConnectorConnectorsIdDocsDocIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorConnectorsIdDocsDocId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsIdDocsDocIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConnectorConnectorsIdDocsDocIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectorConnectorsIdResourcesResourceIdQueryKey(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'connector',
    '/connector/connectors/{id}/resources/{resource_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConnectorConnectorsIdResourcesResourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectorConnectorsIdResourcesResourceIdQueryKey>
  >({
    queryKey: getConnectorConnectorsIdResourcesResourceIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connector
        .connectors(params)
        .resources(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectorConnectorsIdResourcesResourceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsIdResourcesResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConnectorConnectorsIdResourcesResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectorConnectorsIdResourcesResourceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connector.connectors>[0],
  params2: Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectorConnectorsIdResourcesResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConnectorConnectorsIdResourcesResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
