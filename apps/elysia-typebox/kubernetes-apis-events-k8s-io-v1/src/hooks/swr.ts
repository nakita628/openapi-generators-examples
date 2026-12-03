import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisEventsK8sIoV1IndexKey() {
  return ['apis', '/apis/events.k8s.io/v1/'] as const
}

export function useGetApisEventsK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisEventsK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisEventsK8sIoV1EventsKey() {
  return ['apis', '/apis/events.k8s.io/v1/events'] as const
}

export function useGetApisEventsK8sIoV1Events<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1EventsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisEventsK8sIoV1Events<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1EventsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisEventsK8sIoV1NamespacesNamespaceEventsKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', params, keyArgs] as const
}

export function useGetApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1NamespacesNamespaceEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1NamespacesNamespaceEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisEventsK8sIoV1NamespacesNamespaceEventsKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', 'POST'] as const
}

export function usePostApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisEventsK8sIoV1NamespacesNamespaceEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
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
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', 'DELETE'] as const
}

export function useDeleteApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['namespaces']
            >['events']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['namespaces']
            >['events']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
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
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisEventsK8sIoV1NamespacesNamespaceEventsNameKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
) {
  return [
    'apis',
    '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1NamespacesNamespaceEventsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1NamespacesNamespaceEventsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'PUT'] as const
}

export function usePutApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['put']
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
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'DELETE'] as const
}

export function useDeleteApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'PATCH'] as const
}

export function usePatchApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['patch']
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
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(params)
          .events(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisEventsK8sIoV1WatchEventsKey() {
  return ['apis', '/apis/events.k8s.io/v1/watch/events'] as const
}

export function useGetApisEventsK8sIoV1WatchEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1WatchEventsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['events.k8s.io'].v1.watch.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisEventsK8sIoV1WatchEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1WatchEventsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['events.k8s.io'].v1.watch.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return ['apis', '/apis/events.k8s.io/v1/watch/namespaces/{namespace}/events', params] as const
}

export function useGetApisEventsK8sIoV1WatchNamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
      >['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.watch
          .namespaces(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisEventsK8sIoV1WatchNamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
      >['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.watch
          .namespaces(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
  >[0],
) {
  return [
    'apis',
    '/apis/events.k8s.io/v1/watch/namespaces/{namespace}/events/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
              >['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameKey(params, params2)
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
                (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
              >['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.watch
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
              >['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameKey(params, params2)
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
                (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
              >['events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['events.k8s.io'].v1.watch
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
