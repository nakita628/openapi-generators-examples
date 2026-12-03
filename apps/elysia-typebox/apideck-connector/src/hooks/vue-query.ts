import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getConnectorKey() {
  return ['connector'] as const
}

export function getConnectorApisQueryKey(options: Parameters<typeof client.connector.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connector', '/connector/apis', keyArgs] as const
}

export function getConnectorApisQueryOptions(
  options: Parameters<typeof client.connector.apis.get>[0],
) {
  return {
    queryKey: getConnectorApisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector.apis.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConnectorApis<
  TData = Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connector.apis.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.connector.apis.get>>, { error: null }>['data'],
          ReturnType<typeof getConnectorApisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectorApisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector.apis.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectorApisIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
) {
  return ['connector', '/connector/apis/{id}', toValue(params)] as const
}

export function getConnectorApisIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  options: Parameters<ReturnType<typeof client.connector.apis>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectorApisIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector
        .apis(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connector.apis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectorApisIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.connector.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConnectorApisIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector
          .apis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectorApisIdResourcesResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.apis>['resources']>[0]>,
) {
  return [
    'connector',
    '/connector/apis/{id}/resources/{resource_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getConnectorApisIdResourcesResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.apis>['resources']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectorApisIdResourcesResourceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector
        .apis(toValue(params))
        .resources(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.apis>['resources']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.connector.apis>['resources']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectorApisIdResourcesResourceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectorApisIdResourcesResourceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector
          .apis(toValue(params))
          .resources(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectorApisIdResourcesResourceIdCoverageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.apis>['resources']>[0]>,
) {
  return [
    'connector',
    '/connector/apis/{id}/resources/{resource_id}/coverage',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getConnectorApisIdResourcesResourceIdCoverageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.apis>['resources']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConnectorApisIdResourcesResourceIdCoverageQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector
        .apis(toValue(params))
        .resources(toValue(params2))
        .coverage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.connector.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.apis>['resources']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.connector.apis>['resources']>['coverage']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectorApisIdResourcesResourceIdCoverageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConnectorApisIdResourcesResourceIdCoverageQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector
          .apis(toValue(params))
          .resources(toValue(params2))
          .coverage.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConnectorConnectorsQueryOptions(
  options: Parameters<typeof client.connector.connectors.get>[0],
) {
  return {
    queryKey: getConnectorConnectorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector.connectors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.connector.connectors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.connector.connectors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectorConnectorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.connector.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectorConnectorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector.connectors.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectorConnectorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
) {
  return ['connector', '/connector/connectors/{id}', toValue(params)] as const
}

export function getConnectorConnectorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  options: Parameters<ReturnType<typeof client.connector.connectors>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectorConnectorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector
        .connectors(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connector.connectors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectorConnectorsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectorConnectorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector
          .connectors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectorConnectorsIdDocsDocIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0]>,
) {
  return [
    'connector',
    '/connector/connectors/{id}/docs/{doc_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getConnectorConnectorsIdDocsDocIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectorConnectorsIdDocsDocIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector
        .connectors(toValue(params))
        .docs(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.connector.connectors>['docs']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.connector.connectors>['docs']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectorConnectorsIdDocsDocIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectorConnectorsIdDocsDocIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector
          .connectors(toValue(params))
          .docs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectorConnectorsIdResourcesResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'connector',
    '/connector/connectors/{id}/resources/{resource_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getConnectorConnectorsIdResourcesResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConnectorConnectorsIdResourcesResourceIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connector
        .connectors(toValue(params))
        .resources(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.connector.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.connector.connectors>['resources']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.connector.connectors>['resources']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectorConnectorsIdResourcesResourceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConnectorConnectorsIdResourcesResourceIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connector
          .connectors(toValue(params))
          .resources(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
