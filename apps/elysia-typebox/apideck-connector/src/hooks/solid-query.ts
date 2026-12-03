import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createConnectorApis<
  TData = Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.apis.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConnectorApisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.apis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConnectorApisQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createConnectorApisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.connector.apis>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectorApisIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connector.apis>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConnectorApisIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createConnectorApisIdResourcesResourceId<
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
  params: () => Parameters<typeof client.connector.apis>[0],
  params2: () => Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectorApisIdResourcesResourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConnectorApisIdResourcesResourceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createConnectorApisIdResourcesResourceIdCoverage<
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
  params: () => Parameters<typeof client.connector.apis>[0],
  params2: () => Parameters<ReturnType<typeof client.connector.apis>['resources']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConnectorApisIdResourcesResourceIdCoverageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createConnectorConnectors<
  TData = Extract<
    Awaited<ReturnType<typeof client.connector.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.connectors.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.connector.connectors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectorConnectorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.connectors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConnectorConnectorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createConnectorConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.connector.connectors>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectorConnectorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connector.connectors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConnectorConnectorsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createConnectorConnectorsIdDocsDocId<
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
  params: () => Parameters<typeof client.connector.connectors>[0],
  params2: () => Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectorConnectorsIdDocsDocIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConnectorConnectorsIdDocsDocIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createConnectorConnectorsIdResourcesResourceId<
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
  params: () => Parameters<typeof client.connector.connectors>[0],
  params2: () => Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getConnectorConnectorsIdResourcesResourceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
