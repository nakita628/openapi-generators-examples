import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisStorageK8sIoV1IndexKey() {
  return ['apis', '/apis/storage.k8s.io/v1/'] as const
}

export function useGetApisStorageK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1CsidriversKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers', keyArgs] as const
}

export function useGetApisStorageK8sIoV1Csidrivers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsidriversKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1Csidrivers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsidriversKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisStorageK8sIoV1CsidriversKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers', 'POST'] as const
}

export function usePostApisStorageK8sIoV1Csidrivers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisStorageK8sIoV1CsidriversKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[0]
        options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.post(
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

export function getDeleteApisStorageK8sIoV1CsidriversKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1Csidrivers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1CsidriversKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>[0]
        options?: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']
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
              (typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.delete(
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

export function getGetApisStorageK8sIoV1CsidriversNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', params] as const
}

export function useGetApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsidriversNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csidrivers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsidriversNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csidrivers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1CsidriversNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', 'PUT'] as const
}

export function usePutApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStorageK8sIoV1CsidriversNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csidrivers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStorageK8sIoV1CsidriversNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1CsidriversNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csidrivers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1CsidriversNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', 'PATCH'] as const
}

export function usePatchApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStorageK8sIoV1CsidriversNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csidrivers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1CsinodesKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/csinodes', keyArgs] as const
}

export function useGetApisStorageK8sIoV1Csinodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsinodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1Csinodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsinodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisStorageK8sIoV1CsinodesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes', 'POST'] as const
}

export function usePostApisStorageK8sIoV1Csinodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisStorageK8sIoV1CsinodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[0]
        options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.post(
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

export function getDeleteApisStorageK8sIoV1CsinodesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1Csinodes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1CsinodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[0]
        options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.delete(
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

export function getGetApisStorageK8sIoV1CsinodesNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', params] as const
}

export function useGetApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsinodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsinodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1CsinodesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', 'PUT'] as const
}

export function usePutApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStorageK8sIoV1CsinodesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStorageK8sIoV1CsinodesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1CsinodesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1CsinodesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', 'PATCH'] as const
}

export function usePatchApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStorageK8sIoV1CsinodesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1CsinodesNameStatusKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}/status', params] as const
}

export function useGetApisStorageK8sIoV1CsinodesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsinodesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1CsinodesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsinodesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1CsinodesNameStatusKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}/status', 'PUT'] as const
}

export function usePutApisStorageK8sIoV1CsinodesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStorageK8sIoV1CsinodesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1CsinodesNameStatusKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}/status', 'PATCH'] as const
}

export function usePatchApisStorageK8sIoV1CsinodesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStorageK8sIoV1CsinodesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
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
                (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1CsistoragecapacitiesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csistoragecapacities'] as const
}

export function useGetApisStorageK8sIoV1Csistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsistoragecapacitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1Csistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1CsistoragecapacitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
    >['csistoragecapacities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
    params,
    keyArgs,
  ] as const
}

export function useGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
      >['csistoragecapacities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
      >['csistoragecapacities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
    'POST',
  ] as const
}

export function usePostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['post']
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
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
    'DELETE',
  ] as const
}

export function useDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['delete']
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
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
  >[0],
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey(params, params2)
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
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey(params, params2)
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
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    'PUT',
  ] as const
}

export function usePutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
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
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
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
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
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
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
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
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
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
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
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
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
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
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']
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
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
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
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(params)
          .csistoragecapacities(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1StorageclassesKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses', keyArgs] as const
}

export function useGetApisStorageK8sIoV1Storageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1StorageclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.storageclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1Storageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1StorageclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.storageclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisStorageK8sIoV1StorageclassesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses', 'POST'] as const
}

export function usePostApisStorageK8sIoV1Storageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisStorageK8sIoV1StorageclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>[0]
        options?: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']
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
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.storageclasses.post(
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

export function getDeleteApisStorageK8sIoV1StorageclassesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1Storageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1StorageclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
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
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.storageclasses.delete(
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

export function getGetApisStorageK8sIoV1StorageclassesNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', params] as const
}

export function useGetApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1StorageclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .storageclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1StorageclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .storageclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1StorageclassesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', 'PUT'] as const
}

export function usePutApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStorageK8sIoV1StorageclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .storageclasses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStorageK8sIoV1StorageclassesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1StorageclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .storageclasses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1StorageclassesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', 'PATCH'] as const
}

export function usePatchApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStorageK8sIoV1StorageclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .storageclasses(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1VolumeattachmentsKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments', keyArgs] as const
}

export function useGetApisStorageK8sIoV1Volumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattachmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.volumeattachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1Volumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattachmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.volumeattachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisStorageK8sIoV1VolumeattachmentsKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments', 'POST'] as const
}

export function usePostApisStorageK8sIoV1Volumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisStorageK8sIoV1VolumeattachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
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
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattachments.post(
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

export function getDeleteApisStorageK8sIoV1VolumeattachmentsKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1Volumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1VolumeattachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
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
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattachments.delete(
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

export function getGetApisStorageK8sIoV1VolumeattachmentsNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', params] as const
}

export function useGetApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattachmentsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattachmentsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1VolumeattachmentsNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', 'PUT'] as const
}

export function usePutApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStorageK8sIoV1VolumeattachmentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStorageK8sIoV1VolumeattachmentsNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1VolumeattachmentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1VolumeattachmentsNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', 'PATCH'] as const
}

export function usePatchApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStorageK8sIoV1VolumeattachmentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1VolumeattachmentsNameStatusKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}/status', params] as const
}

export function useGetApisStorageK8sIoV1VolumeattachmentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattachmentsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1VolumeattachmentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattachmentsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1VolumeattachmentsNameStatusKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}/status', 'PUT'] as const
}

export function usePutApisStorageK8sIoV1VolumeattachmentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStorageK8sIoV1VolumeattachmentsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1VolumeattachmentsNameStatusKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}/status', 'PATCH'] as const
}

export function usePatchApisStorageK8sIoV1VolumeattachmentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStorageK8sIoV1VolumeattachmentsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1VolumeattributesclassesKey(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses', keyArgs] as const
}

export function useGetApisStorageK8sIoV1Volumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattributesclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.volumeattributesclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1Volumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattributesclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.volumeattributesclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisStorageK8sIoV1VolumeattributesclassesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses', 'POST'] as const
}

export function usePostApisStorageK8sIoV1Volumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisStorageK8sIoV1VolumeattributesclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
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
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattributesclasses.post(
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

export function getDeleteApisStorageK8sIoV1VolumeattributesclassesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1Volumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1VolumeattributesclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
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
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'storage.k8s.io'
        ].v1.volumeattributesclasses.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1VolumeattributesclassesNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}', params] as const
}

export function useGetApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattributesclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattributesclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1VolumeattributesclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattributesclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStorageK8sIoV1VolumeattributesclassesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}', 'PUT'] as const
}

export function usePutApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStorageK8sIoV1VolumeattributesclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattributesclasses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStorageK8sIoV1VolumeattributesclassesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}', 'DELETE'] as const
}

export function useDeleteApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStorageK8sIoV1VolumeattributesclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattributesclasses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStorageK8sIoV1VolumeattributesclassesNameKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}', 'PATCH'] as const
}

export function usePatchApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStorageK8sIoV1VolumeattributesclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattributesclasses(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchCsidriversKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csidrivers'] as const
}

export function useGetApisStorageK8sIoV1WatchCsidrivers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsidriversKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.csidrivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchCsidrivers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsidriversKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.csidrivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchCsidriversNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csidrivers/{name}', params] as const
}

export function useGetApisStorageK8sIoV1WatchCsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsidriversNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .csidrivers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchCsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsidriversNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .csidrivers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchCsinodesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csinodes'] as const
}

export function useGetApisStorageK8sIoV1WatchCsinodes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsinodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.csinodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchCsinodes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsinodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.csinodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchCsinodesNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csinodes/{name}', params] as const
}

export function useGetApisStorageK8sIoV1WatchCsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsinodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .csinodes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchCsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsinodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .csinodes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchCsistoragecapacitiesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csistoragecapacities'] as const
}

export function useGetApisStorageK8sIoV1WatchCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsistoragecapacitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchCsistoragecapacitiesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/watch/namespaces/{namespace}/csistoragecapacities',
    params,
  ] as const
}

export function useGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
        >['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
      >['csistoragecapacities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .namespaces(params)
          .csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
        >['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
      >['csistoragecapacities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
            >['csistoragecapacities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .namespaces(params)
          .csistoragecapacities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
    >['csistoragecapacities']
  >[0],
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/watch/namespaces/{namespace}/csistoragecapacities/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
          >['csistoragecapacities']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
    >['csistoragecapacities']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
        >['csistoragecapacities']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameKey(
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
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .namespaces(params)
          .csistoragecapacities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
          >['csistoragecapacities']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
    >['csistoragecapacities']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
        >['csistoragecapacities']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameKey(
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
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
              >['csistoragecapacities']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .namespaces(params)
          .csistoragecapacities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchStorageclassesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/storageclasses'] as const
}

export function useGetApisStorageK8sIoV1WatchStorageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchStorageclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.storageclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchStorageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchStorageclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.storageclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchStorageclassesNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/storageclasses/{name}', params] as const
}

export function useGetApisStorageK8sIoV1WatchStorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchStorageclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .storageclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchStorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchStorageclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .storageclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchVolumeattachmentsKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/volumeattachments'] as const
}

export function useGetApisStorageK8sIoV1WatchVolumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattachmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.volumeattachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchVolumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattachmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.volumeattachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchVolumeattachmentsNameKey(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/volumeattachments/{name}', params] as const
}

export function useGetApisStorageK8sIoV1WatchVolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattachmentsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .volumeattachments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchVolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattachmentsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .volumeattachments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchVolumeattributesclassesKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/volumeattributesclasses'] as const
}

export function useGetApisStorageK8sIoV1WatchVolumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattributesclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.volumeattributesclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchVolumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattributesclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storage.k8s.io'].v1.watch.volumeattributesclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStorageK8sIoV1WatchVolumeattributesclassesNameKey(
  params: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
  >[0],
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/volumeattributesclasses/{name}', params] as const
}

export function useGetApisStorageK8sIoV1WatchVolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattributesclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .volumeattributesclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStorageK8sIoV1WatchVolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStorageK8sIoV1WatchVolumeattributesclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .volumeattributesclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
