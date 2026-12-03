import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisNetworkingK8sIoV1IndexKey() {
  return ['apis', '/apis/networking.k8s.io/v1/'] as const
}

export function useGetApisNetworkingK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1IngressclassesKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', keyArgs] as const
}

export function useGetApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IngressclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.ingressclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IngressclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.ingressclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisNetworkingK8sIoV1IngressclassesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', 'POST'] as const
}

export function usePostApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisNetworkingK8sIoV1IngressclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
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
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.post(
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

export function getDeleteApisNetworkingK8sIoV1IngressclassesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', 'DELETE'] as const
}

export function useDeleteApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1IngressclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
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
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.delete(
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

export function getGetApisNetworkingK8sIoV1IngressclassesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', params] as const
}

export function useGetApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IngressclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ingressclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IngressclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ingressclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNetworkingK8sIoV1IngressclassesNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'PUT'] as const
}

export function usePutApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNetworkingK8sIoV1IngressclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ingressclasses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNetworkingK8sIoV1IngressclassesNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'DELETE'] as const
}

export function useDeleteApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1IngressclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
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
                (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ingressclasses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNetworkingK8sIoV1IngressclassesNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'PATCH'] as const
}

export function usePatchApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisNetworkingK8sIoV1IngressclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ingressclasses(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1IngressesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingresses'] as const
}

export function useGetApisNetworkingK8sIoV1Ingresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IngressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1Ingresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IngressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1IpaddressesKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', keyArgs] as const
}

export function useGetApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IpaddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.ipaddresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IpaddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.ipaddresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisNetworkingK8sIoV1IpaddressesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', 'POST'] as const
}

export function usePostApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisNetworkingK8sIoV1IpaddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>[0]
        options?: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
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
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.post(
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

export function getDeleteApisNetworkingK8sIoV1IpaddressesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', 'DELETE'] as const
}

export function useDeleteApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1IpaddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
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
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.delete(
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

export function getGetApisNetworkingK8sIoV1IpaddressesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', params] as const
}

export function useGetApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IpaddressesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ipaddresses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1IpaddressesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ipaddresses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNetworkingK8sIoV1IpaddressesNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'PUT'] as const
}

export function usePutApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNetworkingK8sIoV1IpaddressesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ipaddresses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNetworkingK8sIoV1IpaddressesNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'DELETE'] as const
}

export function useDeleteApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1IpaddressesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ipaddresses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNetworkingK8sIoV1IpaddressesNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'PATCH'] as const
}

export function usePatchApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisNetworkingK8sIoV1IpaddressesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ipaddresses(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses',
    params,
    keyArgs,
  ] as const
}

export function useGetApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses', 'POST'] as const
}

export function usePostApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['post']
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses', 'DELETE'] as const
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['delete']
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'PUT',
  ] as const
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .ingresses(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
    >['networkpolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    params,
    keyArgs,
  ] as const
}

export function useGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    'POST',
  ] as const
}

export function usePostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['post']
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    'DELETE',
  ] as const
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['delete']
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey(params, params2)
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey(params, params2)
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'PUT',
  ] as const
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(params)
          .networkpolicies(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1NetworkpoliciesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/networkpolicies'] as const
}

export function useGetApisNetworkingK8sIoV1Networkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NetworkpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1Networkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1NetworkpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1ServicecidrsKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', keyArgs] as const
}

export function useGetApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1ServicecidrsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.servicecidrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1ServicecidrsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.servicecidrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisNetworkingK8sIoV1ServicecidrsKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', 'POST'] as const
}

export function usePostApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisNetworkingK8sIoV1ServicecidrsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>[0]
        options?: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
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
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.post(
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

export function getDeleteApisNetworkingK8sIoV1ServicecidrsKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', 'DELETE'] as const
}

export function useDeleteApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1ServicecidrsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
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
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.delete(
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

export function getGetApisNetworkingK8sIoV1ServicecidrsNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', params] as const
}

export function useGetApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1ServicecidrsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1ServicecidrsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'PUT'] as const
}

export function usePutApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNetworkingK8sIoV1ServicecidrsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisNetworkingK8sIoV1ServicecidrsNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'DELETE'] as const
}

export function useDeleteApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisNetworkingK8sIoV1ServicecidrsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'PATCH'] as const
}

export function usePatchApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisNetworkingK8sIoV1ServicecidrsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1ServicecidrsNameStatusKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', params] as const
}

export function useGetApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1ServicecidrsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1ServicecidrsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameStatusKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', 'PUT'] as const
}

export function usePutApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisNetworkingK8sIoV1ServicecidrsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', 'PATCH'] as const
}

export function usePatchApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchIngressclassesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingressclasses'] as const
}

export function useGetApisNetworkingK8sIoV1WatchIngressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIngressclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.ingressclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchIngressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIngressclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.ingressclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchIngressclassesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingressclasses/{name}', params] as const
}

export function useGetApisNetworkingK8sIoV1WatchIngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIngressclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .ingressclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchIngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIngressclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .ingressclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchIngressesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingresses'] as const
}

export function useGetApisNetworkingK8sIoV1WatchIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIngressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIngressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchIpaddressesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ipaddresses'] as const
}

export function useGetApisNetworkingK8sIoV1WatchIpaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIpaddressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.ipaddresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchIpaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIpaddressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.ipaddresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchIpaddressesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ipaddresses/{name}', params] as const
}

export function useGetApisNetworkingK8sIoV1WatchIpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIpaddressesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .ipaddresses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchIpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchIpaddressesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .ipaddresses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses',
    params,
  ] as const
}

export function useGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>['ingresses']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['ingresses']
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
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameKey(params, params2)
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .ingresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['ingresses']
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
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameKey(params, params2)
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .ingresses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies',
    params,
  ] as const
}

export function useGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['networkpolicies']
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
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameKey(params, params2)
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['networkpolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .networkpolicies(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['networkpolicies']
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
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameKey(params, params2)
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['networkpolicies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(params)
          .networkpolicies(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchNetworkpoliciesKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/networkpolicies'] as const
}

export function useGetApisNetworkingK8sIoV1WatchNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNetworkpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchNetworkpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.networkpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchServicecidrsKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/servicecidrs'] as const
}

export function useGetApisNetworkingK8sIoV1WatchServicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchServicecidrsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.servicecidrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchServicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchServicecidrsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['networking.k8s.io'].v1.watch.servicecidrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisNetworkingK8sIoV1WatchServicecidrsNameKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/servicecidrs/{name}', params] as const
}

export function useGetApisNetworkingK8sIoV1WatchServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchServicecidrsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .servicecidrs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisNetworkingK8sIoV1WatchServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisNetworkingK8sIoV1WatchServicecidrsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .servicecidrs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
