import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisNodeK8sIoV1IndexKey() {
  return ['apis', '/apis/node.k8s.io/v1/'] as const
}

export function useGetApisNodeK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['node.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNodeK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['node.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNodeK8sIoV1RuntimeclassesKey(
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses', keyArgs] as const
}

export function useGetApisNodeK8sIoV1Runtimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1RuntimeclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['node.k8s.io'].v1.runtimeclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNodeK8sIoV1Runtimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1RuntimeclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['node.k8s.io'].v1.runtimeclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisNodeK8sIoV1RuntimeclassesKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses', 'POST'] as const
}

export function usePostApisNodeK8sIoV1Runtimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[0]
      options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisNodeK8sIoV1RuntimeclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[0]
        options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[0]
            options?: Parameters<
              (typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['node.k8s.io'].v1.runtimeclasses.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNodeK8sIoV1RuntimeclassesKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses', 'DELETE'] as const
}

export function useDeleteApisNodeK8sIoV1Runtimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>[0]
      options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNodeK8sIoV1RuntimeclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>[0]
        options?: Parameters<
          (typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']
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
              (typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['node.k8s.io'].v1.runtimeclasses.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNodeK8sIoV1RuntimeclassesNameKey(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0],
) {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', params] as const
}

export function useGetApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1RuntimeclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['node.k8s.io'].v1
          .runtimeclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1RuntimeclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['node.k8s.io'].v1
          .runtimeclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNodeK8sIoV1RuntimeclassesNameKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', 'PUT'] as const
}

export function usePutApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNodeK8sIoV1RuntimeclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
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
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['node.k8s.io'].v1
          .runtimeclasses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNodeK8sIoV1RuntimeclassesNameKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', 'DELETE'] as const
}

export function useDeleteApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNodeK8sIoV1RuntimeclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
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
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['node.k8s.io'].v1
          .runtimeclasses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNodeK8sIoV1RuntimeclassesNameKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', 'PATCH'] as const
}

export function usePatchApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisNodeK8sIoV1RuntimeclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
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
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['node.k8s.io'].v1
          .runtimeclasses(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNodeK8sIoV1WatchRuntimeclassesKey() {
  return ['apis', '/apis/node.k8s.io/v1/watch/runtimeclasses'] as const
}

export function useGetApisNodeK8sIoV1WatchRuntimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1WatchRuntimeclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['node.k8s.io'].v1.watch.runtimeclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNodeK8sIoV1WatchRuntimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1WatchRuntimeclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['node.k8s.io'].v1.watch.runtimeclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNodeK8sIoV1WatchRuntimeclassesNameKey(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>[0],
) {
  return ['apis', '/apis/node.k8s.io/v1/watch/runtimeclasses/{name}', params] as const
}

export function useGetApisNodeK8sIoV1WatchRuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1WatchRuntimeclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['node.k8s.io'].v1.watch
          .runtimeclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNodeK8sIoV1WatchRuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNodeK8sIoV1WatchRuntimeclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['node.k8s.io'].v1.watch
          .runtimeclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
