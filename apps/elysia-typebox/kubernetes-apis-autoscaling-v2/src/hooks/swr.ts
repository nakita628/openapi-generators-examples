import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisAutoscalingV2IndexKey() {
  return ['apis', '/apis/autoscaling/v2/'] as const
}

export function useGetApisAutoscalingV2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV2HorizontalpodautoscalersKey() {
  return ['apis', '/apis/autoscaling/v2/horizontalpodautoscalers'] as const
}

export function useGetApisAutoscalingV2Horizontalpodautoscalers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2HorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v2.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2Horizontalpodautoscalers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2HorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v2.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersKey(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    params,
    keyArgs,
  ] as const
}

export function useGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersKey(
            params,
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
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersKey(
            params,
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
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    'POST',
  ] as const
}

export function usePostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['post']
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
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    'DELETE',
  ] as const
}

export function useDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.namespaces
        >['horizontalpodautoscalers']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['delete']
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
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PUT',
  ] as const
}

export function usePutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusKey(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusKey(
            params,
            params2,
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
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusKey(
            params,
            params2,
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
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['put']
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
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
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
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v2
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAutoscalingV2WatchHorizontalpodautoscalersKey() {
  return ['apis', '/apis/autoscaling/v2/watch/horizontalpodautoscalers'] as const
}

export function useGetApisAutoscalingV2WatchHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2WatchHorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2WatchHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2WatchHorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersKey(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/watch/namespaces/{namespace}/horizontalpodautoscalers',
    params,
  ] as const
}

export function useGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.apis.autoscaling.v2.watch.namespaces
      >['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2.watch
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.apis.autoscaling.v2.watch.namespaces
      >['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2.watch
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameKey(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.watch.namespaces
              >['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameKey(
            params,
            params2,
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
                typeof client.apis.autoscaling.v2.watch.namespaces
              >['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2.watch
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.watch.namespaces
              >['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameKey(
            params,
            params2,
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
                typeof client.apis.autoscaling.v2.watch.namespaces
              >['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v2.watch
          .namespaces(params)
          .horizontalpodautoscalers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
