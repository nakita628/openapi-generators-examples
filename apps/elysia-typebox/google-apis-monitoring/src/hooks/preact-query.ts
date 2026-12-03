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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryKey(
  options?: Parameters<
    (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/locations/global/metricsScopes:listMetricsScopesByMonitoredProject',
    keyArgs,
  ] as const
}

export function getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryKey>
  >({
    queryKey: getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.locations.global[
        'metricsScopes:listMetricsScopesByMonitoredProject'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1NameQueryKey(params: Parameters<typeof client.v1>[0]) {
  return ['v1', '/v1/{name}', params] as const
}

export function getV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameQueryKey>
  >({
    queryKey: getV1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function getPatchV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
    >['values']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/{name}/location/{location}/prometheus/api/v1/label/{label}/values',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
    >['values']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
          >['values']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryKey>
  >({
    queryKey: getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .location(params2)
        .prometheus.api.v1.label(params3)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1NameLocationLocationPrometheusApiV1LabelLabelValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1>['location']
                >['prometheus']['api']['v1']['label']
              >['values']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
      >['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryOptions<TData, TError>(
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

export function useSuspenseV1NameLocationLocationPrometheusApiV1LabelLabelValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1>['location']
                >['prometheus']['api']['v1']['label']
              >['values']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
      >['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NameLocationLocationPrometheusApiV1LabelLabelValuesQueryOptions<TData, TError>(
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

export function getPostV1NameLocationLocationPrometheusApiV1LabelsMutationKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/labels', 'POST'] as const
}

export function getPostV1NameLocationLocationPrometheusApiV1LabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1>['location']
          >['prometheus']['api']['v1']['labels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['labels']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['labels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NameLocationLocationPrometheusApiV1LabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .location(params2)
        .prometheus.api.v1.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NameLocationLocationPrometheusApiV1Labels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1>['location']
              >['prometheus']['api']['v1']['labels']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['labels']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['labels']['post']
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
  const mutationDefaults = getPostV1NameLocationLocationPrometheusApiV1LabelsMutationOptions<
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

export function getV1NameLocationLocationPrometheusApiV1MetadataQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1>['location']
    >['prometheus']['api']['v1']['metadata']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/{name}/location/{location}/prometheus/api/v1/metadata',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1NameLocationLocationPrometheusApiV1MetadataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1>['location']
    >['prometheus']['api']['v1']['metadata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1>['location']
          >['prometheus']['api']['v1']['metadata']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameLocationLocationPrometheusApiV1MetadataQueryKey>
  >({
    queryKey: getV1NameLocationLocationPrometheusApiV1MetadataQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .location(params2)
        .prometheus.api.v1.metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1NameLocationLocationPrometheusApiV1Metadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1>['location']
              >['prometheus']['api']['v1']['metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameLocationLocationPrometheusApiV1MetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1>['location']
      >['prometheus']['api']['v1']['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1NameLocationLocationPrometheusApiV1MetadataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1NameLocationLocationPrometheusApiV1Metadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1>['location']
              >['prometheus']['api']['v1']['metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameLocationLocationPrometheusApiV1MetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1>['location']
      >['prometheus']['api']['v1']['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1NameLocationLocationPrometheusApiV1MetadataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1NameLocationLocationPrometheusApiV1QueryMutationKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/query', 'POST'] as const
}

export function getPostV1NameLocationLocationPrometheusApiV1QueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1>['location']
          >['prometheus']['api']['v1']['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NameLocationLocationPrometheusApiV1QueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .location(params2)
        .prometheus.api.v1.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NameLocationLocationPrometheusApiV1Query<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1>['location']
              >['prometheus']['api']['v1']['query']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['query']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['query']['post']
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
  const mutationDefaults = getPostV1NameLocationLocationPrometheusApiV1QueryMutationOptions<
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

export function getPostV1NameLocationLocationPrometheusApiV1QueryExemplarsMutationKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/query_exemplars', 'POST'] as const
}

export function getPostV1NameLocationLocationPrometheusApiV1QueryExemplarsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_exemplars']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1>['location']
          >['prometheus']['api']['v1']['query_exemplars']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_exemplars']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_exemplars']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NameLocationLocationPrometheusApiV1QueryExemplarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .location(params2)
        .prometheus.api.v1.query_exemplars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NameLocationLocationPrometheusApiV1QueryExemplars<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_exemplars']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1>['location']
              >['prometheus']['api']['v1']['query_exemplars']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['query_exemplars']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['query_exemplars']['post']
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
    getPostV1NameLocationLocationPrometheusApiV1QueryExemplarsMutationOptions<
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

export function getPostV1NameLocationLocationPrometheusApiV1QueryRangeMutationKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/query_range', 'POST'] as const
}

export function getPostV1NameLocationLocationPrometheusApiV1QueryRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1>['location']
          >['prometheus']['api']['v1']['query_range']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_range']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_range']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NameLocationLocationPrometheusApiV1QueryRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .location(params2)
        .prometheus.api.v1.query_range.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NameLocationLocationPrometheusApiV1QueryRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['query_range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1>['location']
              >['prometheus']['api']['v1']['query_range']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['query_range']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['query_range']['post']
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
  const mutationDefaults = getPostV1NameLocationLocationPrometheusApiV1QueryRangeMutationOptions<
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

export function getPostV1NameLocationLocationPrometheusApiV1SeriesMutationKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/series', 'POST'] as const
}

export function getPostV1NameLocationLocationPrometheusApiV1SeriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['series']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1>['location']
          >['prometheus']['api']['v1']['series']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['series']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['series']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1NameLocationLocationPrometheusApiV1SeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .location(params2)
        .prometheus.api.v1.series.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1NameLocationLocationPrometheusApiV1Series<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1>['location']
        >['prometheus']['api']['v1']['series']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1>['location']
              >['prometheus']['api']['v1']['series']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['series']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1>['location']
            >['prometheus']['api']['v1']['series']['post']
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
  const mutationDefaults = getPostV1NameLocationLocationPrometheusApiV1SeriesMutationOptions<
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

export function getV1ParentDashboardsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/dashboards', params, keyArgs] as const
}

export function getV1ParentDashboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dashboards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentDashboardsQueryKey>
  >({
    queryKey: getV1ParentDashboardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .dashboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ParentDashboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ParentDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['dashboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ParentDashboardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ParentDashboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ParentDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['dashboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ParentDashboardsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ParentDashboardsMutationKey() {
  return ['v1', '/v1/{parent}/dashboards', 'POST'] as const
}

export function getPostV1ParentDashboardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentDashboards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentDashboardsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ParentProjectsMutationKey() {
  return ['v1', '/v1/{parent}/projects', 'POST'] as const
}

export function getPostV1ParentProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['projects']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['projects']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['projects']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentProjectsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
