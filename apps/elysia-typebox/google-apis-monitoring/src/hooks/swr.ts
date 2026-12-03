import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectKey(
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

export function useGetV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.locations.global['metricsScopes:listMetricsScopesByMonitoredProject'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.locations.global)['metricsScopes:listMetricsScopesByMonitoredProject']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.locations.global['metricsScopes:listMetricsScopesByMonitoredProject'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1NameKey(params: Parameters<typeof client.v1>[0]) {
  return ['v1', '/v1/{name}', params] as const
}

export function useGetV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1NameKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1NameKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function usePatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1NameLocationLocationPrometheusApiV1LabelLabelValuesKey(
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

export function useGetV1NameLocationLocationPrometheusApiV1LabelLabelValues<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
      >['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NameLocationLocationPrometheusApiV1LabelLabelValuesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.label(params3)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NameLocationLocationPrometheusApiV1LabelLabelValues<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1>['location']>['prometheus']['api']['v1']['label']
      >['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NameLocationLocationPrometheusApiV1LabelLabelValuesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.label(params3)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1NameLocationLocationPrometheusApiV1LabelsKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/labels', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NameLocationLocationPrometheusApiV1LabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1NameLocationLocationPrometheusApiV1MetadataKey(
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

export function useGetV1NameLocationLocationPrometheusApiV1Metadata<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1>['location']
      >['prometheus']['api']['v1']['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NameLocationLocationPrometheusApiV1MetadataKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NameLocationLocationPrometheusApiV1Metadata<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1>['location']
      >['prometheus']['api']['v1']['metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NameLocationLocationPrometheusApiV1MetadataKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1NameLocationLocationPrometheusApiV1QueryKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/query', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NameLocationLocationPrometheusApiV1QueryKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1NameLocationLocationPrometheusApiV1QueryExemplarsKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/query_exemplars', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NameLocationLocationPrometheusApiV1QueryExemplarsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.query_exemplars.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1NameLocationLocationPrometheusApiV1QueryRangeKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/query_range', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NameLocationLocationPrometheusApiV1QueryRangeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.query_range.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1NameLocationLocationPrometheusApiV1SeriesKey() {
  return ['v1', '/v1/{name}/location/{location}/prometheus/api/v1/series', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['location']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NameLocationLocationPrometheusApiV1SeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .location(params2)
          .prometheus.api.v1.series.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ParentDashboardsKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['dashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/dashboards', params, keyArgs] as const
}

export function useGetV1ParentDashboards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['dashboards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ParentDashboardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ParentDashboards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['dashboards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ParentDashboardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ParentDashboardsKey() {
  return ['v1', '/v1/{parent}/dashboards', 'POST'] as const
}

export function usePostV1ParentDashboards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ParentDashboardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['dashboards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['dashboards']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).dashboards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ParentProjectsKey() {
  return ['v1', '/v1/{parent}/projects', 'POST'] as const
}

export function usePostV1ParentProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['projects']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['projects']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ParentProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
