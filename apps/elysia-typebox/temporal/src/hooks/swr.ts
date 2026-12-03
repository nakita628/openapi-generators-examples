import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getClusterKey() {
  return ['cluster'] as const
}

export function getNamespacesKey() {
  return ['namespaces'] as const
}

export function getSystemInfoKey() {
  return ['system-info'] as const
}

export function getGetApiV1ClusterInfoKey() {
  return ['api', '/api/v1/cluster-info'] as const
}

export function useGetApiV1ClusterInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['cluster-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ClusterInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cluster-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClusterInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['cluster-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ClusterInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['cluster-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cluster-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesKey(
  options?: Parameters<typeof client.api.v1.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces', keyArgs] as const
}

export function useGetApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesKey() {
  return ['api', '/api/v1/namespaces', 'POST'] as const
}

export function usePostApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.namespaces.post>[0]
      options?: Parameters<typeof client.api.v1.namespaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.namespaces.post>[0]
        options?: Parameters<typeof client.api.v1.namespaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.namespaces.post>[0]
            options?: Parameters<typeof client.api.v1.namespaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.namespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceActivitiesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/activities', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/pause', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesDeprecatedPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activities-deprecated'].pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/reset', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesDeprecatedResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activities-deprecated'].reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities-deprecated/unpause', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activities-deprecated']['unpause']['post']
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
                typeof client.api.v1.namespaces
              >['activities-deprecated']['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.namespaces
              >['activities-deprecated']['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activities-deprecated'].unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities-deprecated/update-options',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.namespaces
        >['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.namespaces
            >['activities-deprecated']['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.namespaces
          >['activities-deprecated']['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.namespaces
          >['activities-deprecated']['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.namespaces
            >['activities-deprecated']['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v1.namespaces
          >['activities-deprecated']['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v1.namespaces
          >['activities-deprecated']['update-options']['post']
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
                typeof client.api.v1.namespaces
              >['activities-deprecated']['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.namespaces
              >['activities-deprecated']['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activities-deprecated']['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceActivitiesActivityIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivitiesActivityIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivitiesActivityIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/cancel', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['cancel']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/complete', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['complete']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdFailKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/fail', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['fail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .fail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['heartbeat']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['heartbeat']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .heartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceActivitiesActivityIdOutcomeKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/outcome',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceActivitiesActivityIdOutcome<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivitiesActivityIdOutcomeKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .outcome.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceActivitiesActivityIdOutcome<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivitiesActivityIdOutcomeKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .outcome.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/pause', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResetKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/reset', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['resolve-as-canceled']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          ['resolve-as-canceled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/terminate',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['terminate']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['terminate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['terminate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activities/{activityId}/unpause', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activities']>['unpause']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['activities']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activities']
          >['update-options']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['activities']
              >['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .activities(params2)
          ['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivityCompleteKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-complete', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivityComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivityCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['activity-complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activity-complete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceActivityCountKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/activity-count', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceActivityCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivityCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activity-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceActivityCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceActivityCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activity-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivityFailKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-fail', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivityFail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivityFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['activity-fail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activity-fail'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivityHeartbeatKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-heartbeat', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivityHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivityHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['activity-heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activity-heartbeat'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceActivityResolveAsCanceledKey() {
  return ['api', '/api/v1/namespaces/{namespace}/activity-resolve-as-canceled', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceActivityResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceActivityResolveAsCanceledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['activity-resolve-as-canceled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['activity-resolve-as-canceled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceArchivedWorkflowsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/archived-workflows', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceArchivedWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceArchivedWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['archived-workflows'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceArchivedWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceArchivedWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['archived-workflows']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['archived-workflows'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceBatchOperationsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceBatchOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceBatchOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['batch-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceBatchOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceBatchOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['batch-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceBatchOperationsJobIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/batch-operations/{jobId}',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceBatchOperationsJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['batch-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceBatchOperationsJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['batch-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdKey() {
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations/{jobId}', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceBatchOperationsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['batch-operations'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopKey() {
  return ['api', '/api/v1/namespaces/{namespace}/batch-operations/{jobId}/stop', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceBatchOperationsJobIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['batch-operations']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['batch-operations']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['batch-operations']
          >['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceBatchOperationsJobIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['batch-operations']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['batch-operations']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['batch-operations']
          >['stop']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['batch-operations']
              >['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['batch-operations']
              >['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['batch-operations'](params2)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/current-deployment/{deployment.series_name}',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['current-deployment'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceCurrentDeploymentSeriesNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/current-deployment/{seriesName}',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceCurrentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceCurrentDeploymentSeriesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['current-deployment'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceCurrentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceCurrentDeploymentSeriesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['current-deployment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['current-deployment'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceDeploymentsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdKey(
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .deployments(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdKey(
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .deployments(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityKey(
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .deployments(params2)(params3)
          .reachability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityKey(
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .deployments(params2)(params3)
          .reachability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceNexusOperationCountKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operation-count', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceNexusOperationCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operation-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceNexusOperationCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operation-count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operation-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceNexusOperationsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operations', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceNexusOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceNexusOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceNexusOperationsOperationIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationsOperationIdKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationsOperationIdKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdKey() {
  return ['api', '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceNexusOperationsOperationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceNexusOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceNexusOperationsOperationIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['cancel']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'](params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceNexusOperationsOperationIdPollKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/poll',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceNexusOperationsOperationIdPoll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationsOperationIdPollKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'](params2)
          .poll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceNexusOperationsOperationIdPoll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceNexusOperationsOperationIdPollKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'](params2)
          .poll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
        >['terminate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['terminate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
          >['terminate']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['terminate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['nexus-operations']
              >['terminate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['nexus-operations'](params2)
          .terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceScheduleCountKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/schedule-count', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceScheduleCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceScheduleCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['schedule-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceScheduleCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceScheduleCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['schedule-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceSchedulesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/schedules', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceSchedulesScheduleIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSchedulesScheduleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSchedulesScheduleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceSchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceSchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['schedules']
            >['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['schedules']
            >['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          ['matching-times'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['schedules']
        >['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['schedules']
            >['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['schedules']
            >['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          ['matching-times'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/patch', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceSchedulesScheduleIdPatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceSchedulesScheduleIdPatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['patch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          .patch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateKey() {
  return ['api', '/api/v1/namespaces/{namespace}/schedules/{scheduleId}/update', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceSchedulesScheduleIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceSchedulesScheduleIdUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['schedules']>['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .schedules(params2)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceSearchAttributesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/search-attributes', params] as const
}

export function useGetApiV1NamespacesNamespaceSearchAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSearchAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['search-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceSearchAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSearchAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['search-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['update-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['update-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['task-queues']
          >['update-config']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['update-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['task-queues']
              >['update-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['task-queues'](params2)
          ['update-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-build-id-compatibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-build-id-compatibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-versioning-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-versioning-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/task-queues/{task_queue.name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceTaskQueuesTaskQueueName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['task-queues'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceTaskQueuesTaskQueueName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceTaskQueuesTaskQueueNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['task-queues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['task-queues'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceUpdateKey() {
  return ['api', '/api/v1/namespaces/{namespace}/update', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
          >['post']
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
                ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployment-versions'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey(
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey(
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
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
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-compute-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-compute-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          ['update-compute-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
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
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-metadata']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['update-metadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          ['update-metadata'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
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
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['validate-compute-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['worker-deployment-versions']
                >
              >['validate-compute-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          ['validate-compute-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkerDeploymentsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/worker-deployments', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceWorkerDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkerDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-current-version']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'](params2)
          ['set-current-version'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-manager']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-manager']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-manager']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-manager']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-manager']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-manager']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-manager']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-manager']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'](params2)
          ['set-manager'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-deployments'](params2)
          ['set-ramping-version'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkerTaskReachabilityKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/worker-task-reachability',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceWorkerTaskReachability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerTaskReachabilityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-task-reachability'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkerTaskReachability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkerTaskReachabilityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['worker-task-reachability'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkersKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workers', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceWorkers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).workers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).workers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workers.describe(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['describe']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workers.describe(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkersFetchConfigKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/fetch-config', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceWorkersFetchConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkersFetchConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['workers']['fetch-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workers['fetch-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkersHeartbeatKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/heartbeat', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceWorkersHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkersHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['workers']['heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workers.heartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkersUpdateConfigKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workers/update-config', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceWorkersUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkersUpdateConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['workers']['update-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workers['update-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkflowCountKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflow-count', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceWorkflowCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkflowCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkflowRulesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowRulesKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkflowRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['workflow-rules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-rules'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkflowRulesRuleIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowRulesRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-rules'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowRulesRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-rules'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflow-rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceWorkflowRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflow-rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          ['workflow-rules'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkflowsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/workflows', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          ['history-reverse'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseKey(
            params,
            params2,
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
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          ['history-reverse'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['query']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .query(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['trigger-rule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['trigger-rule']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['trigger-rule']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['trigger-rule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['trigger-rule']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['trigger-rule']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['trigger-rule']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['trigger-rule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          ['trigger-rule'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['complete']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['fail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['fail']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['fail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['fail']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['fail']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['fail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .fail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .heartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['pause']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['reset']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          ['resolve-as-canceled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['unpause']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
          >['update-options']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          ['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}/pause', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal-with-start']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['signal-with-start']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['signal-with-start']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['signal-with-start']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['signal-with-start']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['signal-with-start']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['signal-with-start']
          >['post']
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
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['workflows']
                >['signal-with-start']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['workflows']
                >['signal-with-start']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          ['signal-with-start'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseKey() {
  return ['api', '/api/v1/namespaces/{namespace}/workflows/{workflowId}/unpause', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['unpause']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['signal']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .signal(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['terminate']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['terminate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['terminate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['workflows']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['workflows']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['workflows']
          >['update-options']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['workflows']
              >['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          ['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
    'POST',
  ] as const
}

export function usePostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['workflows']>['update']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .workflows(params2)
          .update(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NexusEndpointsKey(
  options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nexus/endpoints', keyArgs] as const
}

export function useGetApiV1NexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NexusEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nexus.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.nexus.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NexusEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nexus.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NexusEndpointsKey() {
  return ['api', '/api/v1/nexus/endpoints', 'POST'] as const
}

export function usePostApiV1NexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.nexus.endpoints.post>[0]
      options?: Parameters<typeof client.api.v1.nexus.endpoints.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NexusEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.nexus.endpoints.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.nexus.endpoints.post>[0]
        options?: Parameters<typeof client.api.v1.nexus.endpoints.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.nexus.endpoints.post>[0]
            options?: Parameters<typeof client.api.v1.nexus.endpoints.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nexus.endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NexusEndpointsIdKey(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
) {
  return ['api', '/api/v1/nexus/endpoints/{id}', params] as const
}

export function useGetApiV1NexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NexusEndpointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nexus.endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NexusEndpointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nexus.endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1NexusEndpointsIdKey() {
  return ['api', '/api/v1/nexus/endpoints/{id}', 'DELETE'] as const
}

export function useDeleteApiV1NexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NexusEndpointsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nexus
          .endpoints(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NexusEndpointsIdUpdateKey() {
  return ['api', '/api/v1/nexus/endpoints/{id}/update', 'POST'] as const
}

export function usePostApiV1NexusEndpointsIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nexus.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NexusEndpointsIdUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.nexus.endpoints>['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nexus
          .endpoints(params)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SystemInfoKey() {
  return ['api', '/api/v1/system-info'] as const
}

export function useGetApiV1SystemInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['system-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['system-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SystemInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['system-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['system-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['system-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClusterKey() {
  return ['cluster', '/cluster'] as const
}

export function useGetCluster<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cluster.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCluster<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cluster.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cluster.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClusterNamespacesKey(
  options?: Parameters<typeof client.cluster.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/namespaces', keyArgs] as const
}

export function useGetClusterNamespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cluster.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClusterNamespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cluster.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cluster.namespaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClusterNamespacesKey() {
  return ['cluster', '/cluster/namespaces', 'POST'] as const
}

export function usePostClusterNamespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.namespaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cluster.namespaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cluster.namespaces.post>[0]
      options?: Parameters<typeof client.cluster.namespaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClusterNamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cluster.namespaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cluster.namespaces.post>[0]
        options?: Parameters<typeof client.cluster.namespaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cluster.namespaces.post>[0]
            options?: Parameters<typeof client.cluster.namespaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cluster.namespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClusterNamespacesNamespaceKey(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/namespaces/{namespace}', params, keyArgs] as const
}

export function useGetClusterNamespacesNamespace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNamespacesNamespaceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClusterNamespacesNamespace<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cluster.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNamespacesNamespaceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClusterNamespacesNamespaceSearchAttributesKey(
  params: Parameters<typeof client.cluster.namespaces>[0],
) {
  return ['cluster', '/cluster/namespaces/{namespace}/search-attributes', params] as const
}

export function useGetClusterNamespacesNamespaceSearchAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNamespacesNamespaceSearchAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster
          .namespaces(params)
          ['search-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClusterNamespacesNamespaceSearchAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNamespacesNamespaceSearchAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.cluster.namespaces>['search-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster
          .namespaces(params)
          ['search-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClusterNamespacesNamespaceUpdateKey() {
  return ['cluster', '/cluster/namespaces/{namespace}/update', 'POST'] as const
}

export function usePostClusterNamespacesNamespaceUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClusterNamespacesNamespaceUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.namespaces>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cluster.namespaces>['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cluster
          .namespaces(params)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClusterNexusEndpointsKey(
  options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cluster', '/cluster/nexus/endpoints', keyArgs] as const
}

export function useGetClusterNexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNexusEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.nexus.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClusterNexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cluster.nexus.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNexusEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.cluster.nexus.endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.nexus.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClusterNexusEndpointsKey() {
  return ['cluster', '/cluster/nexus/endpoints', 'POST'] as const
}

export function usePostClusterNexusEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cluster.nexus.endpoints.post>[0]
      options?: Parameters<typeof client.cluster.nexus.endpoints.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClusterNexusEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cluster.nexus.endpoints.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cluster.nexus.endpoints.post>[0]
        options?: Parameters<typeof client.cluster.nexus.endpoints.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cluster.nexus.endpoints.post>[0]
            options?: Parameters<typeof client.cluster.nexus.endpoints.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cluster.nexus.endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClusterNexusEndpointsIdKey(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
) {
  return ['cluster', '/cluster/nexus/endpoints/{id}', params] as const
}

export function useGetClusterNexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNexusEndpointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.nexus.endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClusterNexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClusterNexusEndpointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cluster.nexus.endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteClusterNexusEndpointsIdKey() {
  return ['cluster', '/cluster/nexus/endpoints/{id}', 'DELETE'] as const
}

export function useDeleteClusterNexusEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClusterNexusEndpointsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cluster.nexus
          .endpoints(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClusterNexusEndpointsIdUpdateKey() {
  return ['cluster', '/cluster/nexus/endpoints/{id}/update', 'POST'] as const
}

export function usePostClusterNexusEndpointsIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.cluster.nexus.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClusterNexusEndpointsIdUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.cluster.nexus.endpoints>['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cluster.nexus
          .endpoints(params)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceActivitiesKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/activities', params, keyArgs] as const
}

export function useGetNamespacesNamespaceActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesDeprecatedPauseKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/pause', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesDeprecatedPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesDeprecatedPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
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
              ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['activities-deprecated']['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activities-deprecated'].pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesDeprecatedResetKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/reset', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesDeprecatedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesDeprecatedResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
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
              ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['activities-deprecated']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activities-deprecated'].reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUnpauseKey() {
  return ['namespaces', '/namespaces/{namespace}/activities-deprecated/unpause', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesDeprecatedUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesDeprecatedUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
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
              ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['activities-deprecated']['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activities-deprecated'].unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities-deprecated/update-options',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceActivitiesDeprecatedUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesDeprecatedUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activities-deprecated']['update-options']['post']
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
                typeof client.namespaces
              >['activities-deprecated']['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.namespaces
              >['activities-deprecated']['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activities-deprecated']['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceActivitiesActivityIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivitiesActivityIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivitiesActivityIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdCancelKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/cancel', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdCompleteKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/complete', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdFailKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/fail', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['fail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .fail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdHeartbeatKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .heartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceActivitiesActivityIdOutcomeKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/outcome',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceActivitiesActivityIdOutcome<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivitiesActivityIdOutcomeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .outcome.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceActivitiesActivityIdOutcome<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivitiesActivityIdOutcomeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['outcome']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .outcome.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdPauseKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/pause', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdResetKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/reset', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdResolveAsCanceledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['activities']
          >['resolve-as-canceled']['post']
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
                ReturnType<typeof client.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['activities']
              >['resolve-as-canceled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          ['resolve-as-canceled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdTerminateKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/terminate',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['terminate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdUnpauseKey() {
  return ['namespaces', '/namespaces/{namespace}/activities/{activityId}/unpause', 'POST'] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['activities']>['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['activities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivitiesActivityIdUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['activities']>['update-options']['post']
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
                ReturnType<typeof client.namespaces>['activities']
              >['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['activities']
              >['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .activities(params2)
          ['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivityCompleteKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-complete', 'POST'] as const
}

export function usePostNamespacesNamespaceActivityComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivityCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.namespaces>['activity-complete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['activity-complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activity-complete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceActivityCountKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/activity-count', params, keyArgs] as const
}

export function useGetNamespacesNamespaceActivityCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivityCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['activity-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceActivityCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['activity-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceActivityCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['activity-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivityFailKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-fail', 'POST'] as const
}

export function usePostNamespacesNamespaceActivityFail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivityFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-fail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[0]
            options?: Parameters<ReturnType<typeof client.namespaces>['activity-fail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activity-fail'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivityHeartbeatKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-heartbeat', 'POST'] as const
}

export function usePostNamespacesNamespaceActivityHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivityHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.namespaces>['activity-heartbeat']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['activity-heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activity-heartbeat'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceActivityResolveAsCanceledKey() {
  return ['namespaces', '/namespaces/{namespace}/activity-resolve-as-canceled', 'POST'] as const
}

export function usePostNamespacesNamespaceActivityResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceActivityResolveAsCanceledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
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
              ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['activity-resolve-as-canceled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['activity-resolve-as-canceled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceArchivedWorkflowsKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/archived-workflows', params, keyArgs] as const
}

export function useGetNamespacesNamespaceArchivedWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceArchivedWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['archived-workflows'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceArchivedWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['archived-workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceArchivedWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['archived-workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['archived-workflows'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceBatchOperationsKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/batch-operations', params, keyArgs] as const
}

export function useGetNamespacesNamespaceBatchOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceBatchOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['batch-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceBatchOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['batch-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceBatchOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['batch-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceBatchOperationsJobIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/batch-operations/{jobId}',
    params,
    params2,
  ] as const
}

export function useGetNamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceBatchOperationsJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['batch-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceBatchOperationsJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['batch-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceBatchOperationsJobIdKey() {
  return ['namespaces', '/namespaces/{namespace}/batch-operations/{jobId}', 'POST'] as const
}

export function usePostNamespacesNamespaceBatchOperationsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceBatchOperationsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['batch-operations'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceBatchOperationsJobIdStopKey() {
  return ['namespaces', '/namespaces/{namespace}/batch-operations/{jobId}/stop', 'POST'] as const
}

export function usePostNamespacesNamespaceBatchOperationsJobIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['batch-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceBatchOperationsJobIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['batch-operations']>['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['batch-operations'](params2)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/current-deployment/{deployment.series_name}',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceCurrentDeploymentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['current-deployment'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceCurrentDeploymentSeriesNameKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/current-deployment/{seriesName}',
    params,
    params2,
  ] as const
}

export function useGetNamespacesNamespaceCurrentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceCurrentDeploymentSeriesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['current-deployment'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceCurrentDeploymentSeriesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['current-deployment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceCurrentDeploymentSeriesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['current-deployment']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['current-deployment'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceDeploymentsKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function useGetNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .deployments(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .deployments(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['deployments']>
    >['reachability']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/deployments/{deployment.series_name}/{deployment.build_id}/reachability',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityKey(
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
              ReturnType<ReturnType<typeof client.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .deployments(params2)(params3)
          .reachability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['deployments']>
        >['reachability']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['deployments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['deployments']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['deployments']>
      >['reachability']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityKey(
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
              ReturnType<ReturnType<typeof client.namespaces>['deployments']>
            >['reachability']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .deployments(params2)(params3)
          .reachability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceNexusOperationCountKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/nexus-operation-count', params, keyArgs] as const
}

export function useGetNamespacesNamespaceNexusOperationCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operation-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceNexusOperationCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operation-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operation-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceNexusOperationsKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/nexus-operations', params, keyArgs] as const
}

export function useGetNamespacesNamespaceNexusOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceNexusOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceNexusOperationsOperationIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationsOperationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationsOperationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdKey() {
  return ['namespaces', '/namespaces/{namespace}/nexus-operations/{operationId}', 'POST'] as const
}

export function usePostNamespacesNamespaceNexusOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceNexusOperationsOperationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdCancelKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/cancel',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceNexusOperationsOperationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceNexusOperationsOperationIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'](params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceNexusOperationsOperationIdPollKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/poll',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceNexusOperationsOperationIdPoll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationsOperationIdPollKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'](params2)
          .poll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceNexusOperationsOperationIdPoll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceNexusOperationsOperationIdPollKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['poll']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'](params2)
          .poll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceNexusOperationsOperationIdTerminateKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/nexus-operations/{operationId}/terminate',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceNexusOperationsOperationIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['nexus-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['nexus-operations']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceNexusOperationsOperationIdTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['nexus-operations']
            >['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['nexus-operations']>['terminate']['post']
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
                ReturnType<typeof client.namespaces>['nexus-operations']
              >['terminate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['nexus-operations']
              >['terminate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['nexus-operations'](params2)
          .terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceScheduleCountKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/schedule-count', params, keyArgs] as const
}

export function useGetNamespacesNamespaceScheduleCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceScheduleCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['schedule-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceScheduleCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['schedule-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceScheduleCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedule-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['schedule-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceSchedulesKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/schedules', params, keyArgs] as const
}

export function useGetNamespacesNamespaceSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceSchedulesScheduleIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
) {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', params, params2] as const
}

export function useGetNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceSchedulesScheduleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceSchedulesScheduleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceSchedulesScheduleIdKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', 'POST'] as const
}

export function usePostNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceSchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNamespacesNamespaceSchedulesScheduleIdKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}', 'DELETE'] as const
}

export function useDeleteNamespacesNamespaceSchedulesScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNamespacesNamespaceSchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceSchedulesScheduleIdMatchingTimesKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/schedules/{scheduleId}/matching-times',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceSchedulesScheduleIdMatchingTimesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          ['matching-times'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceSchedulesScheduleIdMatchingTimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceSchedulesScheduleIdMatchingTimesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['matching-times']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          ['matching-times'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceSchedulesScheduleIdPatchKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}/patch', 'POST'] as const
}

export function usePostNamespacesNamespaceSchedulesScheduleIdPatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceSchedulesScheduleIdPatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['patch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          .patch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceSchedulesScheduleIdUpdateKey() {
  return ['namespaces', '/namespaces/{namespace}/schedules/{scheduleId}/update', 'POST'] as const
}

export function usePostNamespacesNamespaceSchedulesScheduleIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['schedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceSchedulesScheduleIdUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['schedules']>['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .schedules(params2)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/update-config',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['update-config']['post']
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
                ReturnType<typeof client.namespaces>['task-queues']
              >['update-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['task-queues']
              >['update-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['task-queues'](params2)
          ['update-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.namespaces>['task-queues']
    >['worker-build-id-compatibility']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/worker-build-id-compatibility',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityKey(
            params,
            params2,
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
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-build-id-compatibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-build-id-compatibility']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-build-id-compatibility']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityKey(
            params,
            params2,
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
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-build-id-compatibility']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-build-id-compatibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{taskQueue}/worker-versioning-rules',
    params,
    params2,
  ] as const
}

export function useGetNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-versioning-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['task-queues']
        >['worker-versioning-rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.namespaces>['task-queues']
      >['worker-versioning-rules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['task-queues']
            >['worker-versioning-rules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['task-queues'](params2)
          ['worker-versioning-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceTaskQueuesTaskQueueNameKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/task-queues/{task_queue.name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceTaskQueuesTaskQueueName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceTaskQueuesTaskQueueNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['task-queues'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceTaskQueuesTaskQueueName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['task-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceTaskQueuesTaskQueueNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['task-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['task-queues'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployment-versions'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey(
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
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey(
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
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}',
    'DELETE',
  ] as const
}

export function useDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['delete']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-compute-config',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-compute-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-compute-config']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-compute-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-compute-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          ['update-compute-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/update-metadata',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['update-metadata']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['update-metadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['update-metadata']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-metadata']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['update-metadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          ['update-metadata'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployment-versions/{deployment_version.deployment_name}/{deployment_version.build_id}/validate-compute-config',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
        >['validate-compute-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployment-versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
            >['validate-compute-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
          >['validate-compute-config']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['validate-compute-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['worker-deployment-versions']>
              >['validate-compute-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployment-versions'](params2)(params3)
          ['validate-compute-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkerDeploymentsKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/worker-deployments', params, keyArgs] as const
}

export function useGetNamespacesNamespaceWorkerDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkerDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkerDeploymentsDeploymentNameKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    params,
    params2,
  ] as const
}

export function useGetNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerDeploymentsDeploymentNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerDeploymentsDeploymentNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}',
    'DELETE',
  ] as const
}

export function useDeleteNamespacesNamespaceWorkerDeploymentsDeploymentName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNamespacesNamespaceWorkerDeploymentsDeploymentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['worker-deployments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-current-version',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-current-version']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-current-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-current-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-current-version']['post']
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
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-current-version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'](params2)
          ['set-current-version'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-manager',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-manager']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-manager']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-manager']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-manager']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-manager']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-manager']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-manager']['post']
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
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-manager']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-manager']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'](params2)
          ['set-manager'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-deployments/{deploymentName}/set-ramping-version',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.namespaces>['worker-deployments']
        >['set-ramping-version']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['worker-deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.namespaces>['worker-deployments']
            >['set-ramping-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.namespaces>['worker-deployments']
          >['set-ramping-version']['post']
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
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['worker-deployments']
              >['set-ramping-version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-deployments'](params2)
          ['set-ramping-version'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkerTaskReachabilityKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/worker-task-reachability',
    params,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceWorkerTaskReachability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerTaskReachabilityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-task-reachability'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkerTaskReachability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkerTaskReachabilityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['worker-task-reachability']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['worker-task-reachability'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkersKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workers', params, keyArgs] as const
}

export function useGetNamespacesNamespaceWorkers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).workers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).workers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkersDescribeWorkerInstanceKeyKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
) {
  return [
    'namespaces',
    '/namespaces/{namespace}/workers/describe/{workerInstanceKey}',
    params,
    params2,
  ] as const
}

export function useGetNamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkersDescribeWorkerInstanceKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workers.describe(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkersDescribeWorkerInstanceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workers']['describe']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkersDescribeWorkerInstanceKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workers']['describe']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workers.describe(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkersFetchConfigKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/fetch-config', 'POST'] as const
}

export function usePostNamespacesNamespaceWorkersFetchConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkersFetchConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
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
              ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['workers']['fetch-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workers['fetch-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkersHeartbeatKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/heartbeat', 'POST'] as const
}

export function usePostNamespacesNamespaceWorkersHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkersHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']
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
              ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['workers']['heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workers.heartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkersUpdateConfigKey() {
  return ['namespaces', '/namespaces/{namespace}/workers/update-config', 'POST'] as const
}

export function usePostNamespacesNamespaceWorkersUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['workers']['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['workers']['update-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkersUpdateConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.namespaces>['workers']['update-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.namespaces>['workers']['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.namespaces>['workers']['update-config']['post']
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
              ReturnType<typeof client.namespaces>['workers']['update-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.namespaces>['workers']['update-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workers['update-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkflowCountKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflow-count', params, keyArgs] as const
}

export function useGetNamespacesNamespaceWorkflowCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['workflow-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkflowCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['workflow-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkflowRulesKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflow-rules', params, keyArgs] as const
}

export function useGetNamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['workflow-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params)['workflow-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowRulesKey() {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules', 'POST'] as const
}

export function usePostNamespacesNamespaceWorkflowRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkflowRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['workflow-rules'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkflowRulesRuleIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
) {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules/{ruleId}', params, params2] as const
}

export function useGetNamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowRulesRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['workflow-rules'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowRulesRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          ['workflow-rules'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNamespacesNamespaceWorkflowRulesRuleIdKey() {
  return ['namespaces', '/namespaces/{namespace}/workflow-rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteNamespacesNamespaceWorkflowRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflow-rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNamespacesNamespaceWorkflowRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflow-rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          ['workflow-rules'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkflowsKey(
  params: Parameters<typeof client.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces/{namespace}/workflows', params, keyArgs] as const
}

export function useGetNamespacesNamespaceWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.namespaces>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.namespaces>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.namespaces(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceWorkflowsExecutionWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkflowsExecutionWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseKey(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/history-reverse',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          ['history-reverse'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['history-reverse']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          ['history-reverse'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/query/{query.query_type}',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']>['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['query']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .query(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{execution.workflow_id}/trigger-rule',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['trigger-rule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          ['trigger-rule'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}', 'POST'] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/complete',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['complete']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/fail',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['fail']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['fail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['fail']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['fail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['fail']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['fail']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['fail']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['fail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .fail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/heartbeat',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['heartbeat']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['heartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['heartbeat']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .heartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/pause',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['pause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['pause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['pause']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/reset',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['reset']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/resolve-as-canceled',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['resolve-as-canceled']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['resolve-as-canceled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['resolve-as-canceled']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['resolve-as-canceled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          ['resolve-as-canceled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/unpause',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['unpause']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['unpause']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/activities/{activityId}/update-options',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
        >['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
            >['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
          >['update-options']['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['activities']
              >['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .activities(params3)
          ['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdPauseKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}/pause', 'POST'] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflowId}/signal-with-start/{signalName}',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
          >['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal-with-start']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          ['signal-with-start'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseKey() {
  return ['namespaces', '/namespaces/{namespace}/workflows/{workflowId}/unpause', 'POST'] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowIdUnpause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowIdUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['unpause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .unpause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/cancel',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/reset',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/signal/{signalName}',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
          >['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['signal']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .signal(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/terminate',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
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
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['terminate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update-options',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update-options']['post']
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
                ReturnType<typeof client.namespaces>['workflows']
              >['update-options']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.namespaces>['workflows']
              >['update-options']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          ['update-options'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameKey() {
  return [
    'namespaces',
    '/namespaces/{namespace}/workflows/{workflow_execution.workflow_id}/update/{request.input.name}',
    'POST',
  ] as const
}

export function usePostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.namespaces>['workflows']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
          >['post']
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
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.namespaces>['workflows']>['update']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .namespaces(params)
          .workflows(params2)
          .update(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemInfoKey() {
  return ['system-info', '/system-info'] as const
}

export function useGetSystemInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['system-info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['system-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['system-info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['system-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['system-info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['system-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['system-info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['system-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
