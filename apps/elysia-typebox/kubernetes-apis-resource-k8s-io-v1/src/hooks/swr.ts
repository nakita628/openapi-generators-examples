import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisResourceK8sIoV1IndexKey() {
  return ['apis', '/apis/resource.k8s.io/v1/'] as const
}

export function useGetApisResourceK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1DeviceclassesKey(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses', keyArgs] as const
}

export function useGetApisResourceK8sIoV1Deviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DeviceclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.deviceclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1Deviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DeviceclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.deviceclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisResourceK8sIoV1DeviceclassesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses', 'POST'] as const
}

export function usePostApisResourceK8sIoV1Deviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisResourceK8sIoV1DeviceclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>[0]
        options?: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']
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
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.deviceclasses.post(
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

export function getDeleteApisResourceK8sIoV1DeviceclassesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses', 'DELETE'] as const
}

export function useDeleteApisResourceK8sIoV1Deviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1DeviceclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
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
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.deviceclasses.delete(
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

export function getGetApisResourceK8sIoV1DeviceclassesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0],
) {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', params] as const
}

export function useGetApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DeviceclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .deviceclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DeviceclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .deviceclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisResourceK8sIoV1DeviceclassesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', 'PUT'] as const
}

export function usePutApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisResourceK8sIoV1DeviceclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .deviceclasses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisResourceK8sIoV1DeviceclassesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', 'DELETE'] as const
}

export function useDeleteApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1DeviceclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .deviceclasses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisResourceK8sIoV1DeviceclassesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', 'PATCH'] as const
}

export function usePatchApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisResourceK8sIoV1DeviceclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .deviceclasses(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1DevicetaintrulesKey(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules', keyArgs] as const
}

export function useGetApisResourceK8sIoV1Devicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DevicetaintrulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.devicetaintrules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1Devicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DevicetaintrulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.devicetaintrules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisResourceK8sIoV1DevicetaintrulesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules', 'POST'] as const
}

export function usePostApisResourceK8sIoV1Devicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisResourceK8sIoV1DevicetaintrulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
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
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.devicetaintrules.post(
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

export function getDeleteApisResourceK8sIoV1DevicetaintrulesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules', 'DELETE'] as const
}

export function useDeleteApisResourceK8sIoV1Devicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1DevicetaintrulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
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
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.devicetaintrules.delete(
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

export function getGetApisResourceK8sIoV1DevicetaintrulesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
) {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', params] as const
}

export function useGetApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DevicetaintrulesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DevicetaintrulesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisResourceK8sIoV1DevicetaintrulesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', 'PUT'] as const
}

export function usePutApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisResourceK8sIoV1DevicetaintrulesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisResourceK8sIoV1DevicetaintrulesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', 'DELETE'] as const
}

export function useDeleteApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1DevicetaintrulesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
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
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisResourceK8sIoV1DevicetaintrulesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', 'PATCH'] as const
}

export function usePatchApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisResourceK8sIoV1DevicetaintrulesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1DevicetaintrulesNameStatusKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
) {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status', params] as const
}

export function useGetApisResourceK8sIoV1DevicetaintrulesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DevicetaintrulesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1DevicetaintrulesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1DevicetaintrulesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisResourceK8sIoV1DevicetaintrulesNameStatusKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status', 'PUT'] as const
}

export function usePutApisResourceK8sIoV1DevicetaintrulesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisResourceK8sIoV1DevicetaintrulesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisResourceK8sIoV1DevicetaintrulesNameStatusKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status', 'PATCH'] as const
}

export function usePatchApisResourceK8sIoV1DevicetaintrulesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisResourceK8sIoV1DevicetaintrulesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
    params,
    keyArgs,
  ] as const
}

export function useGetApisResourceK8sIoV1NamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1NamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimsKey() {
  return ['apis', '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims', 'POST'] as const
}

export function usePostApisResourceK8sIoV1NamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['post']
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
    'DELETE',
  ] as const
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['delete']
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    'PUT',
  ] as const
}

export function usePutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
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
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']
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
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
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
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaims(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    params,
    keyArgs,
  ] as const
}

export function useGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesKey(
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesKey(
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    'POST',
  ] as const
}

export function usePostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['post']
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    'DELETE',
  ] as const
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['delete']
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']
  >[0],
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    'PUT',
  ] as const
}

export function usePutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']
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
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(params)
          .resourceclaimtemplates(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1ResourceclaimsKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceclaims'] as const
}

export function useGetApisResourceK8sIoV1Resourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1Resourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1ResourceclaimtemplatesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceclaimtemplates'] as const
}

export function useGetApisResourceK8sIoV1Resourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceclaimtemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1Resourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceclaimtemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1ResourceslicesKey(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices', keyArgs] as const
}

export function useGetApisResourceK8sIoV1Resourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceslicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.resourceslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1Resourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceslicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.resourceslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisResourceK8sIoV1ResourceslicesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices', 'POST'] as const
}

export function usePostApisResourceK8sIoV1Resourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisResourceK8sIoV1ResourceslicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>[0]
        options?: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']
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
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.resourceslices.post(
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

export function getDeleteApisResourceK8sIoV1ResourceslicesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices', 'DELETE'] as const
}

export function useDeleteApisResourceK8sIoV1Resourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1ResourceslicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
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
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.resourceslices.delete(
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

export function getGetApisResourceK8sIoV1ResourceslicesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0],
) {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', params] as const
}

export function useGetApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceslicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .resourceslices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1ResourceslicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .resourceslices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisResourceK8sIoV1ResourceslicesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', 'PUT'] as const
}

export function usePutApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisResourceK8sIoV1ResourceslicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .resourceslices(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisResourceK8sIoV1ResourceslicesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', 'DELETE'] as const
}

export function useDeleteApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisResourceK8sIoV1ResourceslicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .resourceslices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisResourceK8sIoV1ResourceslicesNameKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', 'PATCH'] as const
}

export function usePatchApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisResourceK8sIoV1ResourceslicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .resourceslices(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchDeviceclassesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/deviceclasses'] as const
}

export function useGetApisResourceK8sIoV1WatchDeviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDeviceclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.deviceclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchDeviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDeviceclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.deviceclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchDeviceclassesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>[0],
) {
  return ['apis', '/apis/resource.k8s.io/v1/watch/deviceclasses/{name}', params] as const
}

export function useGetApisResourceK8sIoV1WatchDeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDeviceclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .deviceclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchDeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDeviceclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .deviceclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchDevicetaintrulesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/devicetaintrules'] as const
}

export function useGetApisResourceK8sIoV1WatchDevicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDevicetaintrulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.devicetaintrules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchDevicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDevicetaintrulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.devicetaintrules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchDevicetaintrulesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>[0],
) {
  return ['apis', '/apis/resource.k8s.io/v1/watch/devicetaintrules/{name}', params] as const
}

export function useGetApisResourceK8sIoV1WatchDevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDevicetaintrulesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .devicetaintrules(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchDevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchDevicetaintrulesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .devicetaintrules(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims',
    params,
  ] as const
}

export function useGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaims']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaims']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaims']
  >[0],
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaims']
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
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaims']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaims']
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
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaims']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameKey(params, params2)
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates',
    params,
  ] as const
}

export function useGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaimtemplates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaimtemplates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
            >['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaimtemplates']
  >[0],
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaimtemplates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaimtemplates']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaimtemplates']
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
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaimtemplates']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameKey(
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaimtemplates']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaimtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaimtemplates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaimtemplates']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaimtemplates']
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
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaimtemplates']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameKey(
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
              >['resourceclaimtemplates']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(params)
          .resourceclaimtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchResourceclaimsKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceclaims'] as const
}

export function useGetApisResourceK8sIoV1WatchResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.resourceclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchResourceclaimtemplatesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceclaimtemplates'] as const
}

export function useGetApisResourceK8sIoV1WatchResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceclaimtemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceclaimtemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.resourceclaimtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchResourceslicesKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceslices'] as const
}

export function useGetApisResourceK8sIoV1WatchResourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceslicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.resourceslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchResourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceslicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['resource.k8s.io'].v1.watch.resourceslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisResourceK8sIoV1WatchResourceslicesNameKey(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>[0],
) {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceslices/{name}', params] as const
}

export function useGetApisResourceK8sIoV1WatchResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceslicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .resourceslices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisResourceK8sIoV1WatchResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisResourceK8sIoV1WatchResourceslicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .resourceslices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
