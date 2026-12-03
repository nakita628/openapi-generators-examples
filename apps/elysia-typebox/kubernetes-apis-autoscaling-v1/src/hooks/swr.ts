import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisAutoscalingV1IndexKey() {
  return ['apis', '/apis/autoscaling/v1/'] as const
}

export function useGetApisAutoscalingV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV1HorizontalpodautoscalersKey() {
  return ['apis', '/apis/autoscaling/v1/horizontalpodautoscalers'] as const
}

export function useGetApisAutoscalingV1Horizontalpodautoscalers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1HorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v1.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV1Horizontalpodautoscalers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1HorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v1.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersKey(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    params,
    keyArgs,
  ] as const
}

export function useGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersKey(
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
              typeof client.apis.autoscaling.v1.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersKey(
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
              typeof client.apis.autoscaling.v1.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    'POST',
  ] as const
}

export function usePostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.namespaces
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
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.namespaces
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
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v1.namespaces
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
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v1
          .namespaces(params)
          .horizontalpodautoscalers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    'DELETE',
  ] as const
}

export function useDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v1.namespaces
        >['horizontalpodautoscalers']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.namespaces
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
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.namespaces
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
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.apis.autoscaling.v1.namespaces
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
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v1
          .namespaces(params)
          .horizontalpodautoscalers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function useImmutableGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PUT',
  ] as const
}

export function usePutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusKey(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusKey(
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
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function useImmutableGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusKey(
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
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.autoscaling.v1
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

export function getGetApisAutoscalingV1WatchHorizontalpodautoscalersKey() {
  return ['apis', '/apis/autoscaling/v1/watch/horizontalpodautoscalers'] as const
}

export function useGetApisAutoscalingV1WatchHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1WatchHorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV1WatchHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1WatchHorizontalpodautoscalersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersKey(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers',
    params,
  ] as const
}

export function useGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v1.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.apis.autoscaling.v1.watch.namespaces
      >['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1.watch
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v1.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.apis.autoscaling.v1.watch.namespaces
      >['horizontalpodautoscalers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v1.watch.namespaces
            >['horizontalpodautoscalers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.autoscaling.v1.watch
          .namespaces(params)
          .horizontalpodautoscalers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameKey(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v1.watch.namespaces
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
        ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameKey(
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
                typeof client.apis.autoscaling.v1.watch.namespaces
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
        const { data, error } = await client.apis.autoscaling.v1.watch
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

export function useImmutableGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v1.watch.namespaces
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
        ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameKey(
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
                typeof client.apis.autoscaling.v1.watch.namespaces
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
        const { data, error } = await client.apis.autoscaling.v1.watch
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
