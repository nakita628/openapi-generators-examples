import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisDiscoveryK8sIoV1IndexKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/'] as const
}

export function useGetApisDiscoveryK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisDiscoveryK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisDiscoveryK8sIoV1EndpointslicesKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/endpointslices'] as const
}

export function useGetApisDiscoveryK8sIoV1Endpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1EndpointslicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['discovery.k8s.io'].v1.endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisDiscoveryK8sIoV1Endpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1EndpointslicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['discovery.k8s.io'].v1.endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
    >['endpointslices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    params,
    keyArgs,
  ] as const
}

export function useGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    'POST',
  ] as const
}

export function usePostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['post']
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
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    'DELETE',
  ] as const
}

export function useDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['delete']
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
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey(params, params2)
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
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey(params, params2)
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
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    'PUT',
  ] as const
}

export function usePutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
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
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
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
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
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
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(params)
          .endpointslices(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisDiscoveryK8sIoV1WatchEndpointslicesKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/watch/endpointslices'] as const
}

export function useGetApisDiscoveryK8sIoV1WatchEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1WatchEndpointslicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['discovery.k8s.io'].v1.watch.endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisDiscoveryK8sIoV1WatchEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1WatchEndpointslicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['discovery.k8s.io'].v1.watch.endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices',
    params,
  ] as const
}

export function useGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
          .namespaces(params)
          .endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
            >['endpointslices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
          .namespaces(params)
          .endpointslices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']
  >[0],
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
              >['endpointslices']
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
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameKey(params, params2)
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
                (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
              >['endpointslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
          .namespaces(params)
          .endpointslices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
              >['endpointslices']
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
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameKey(params, params2)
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
                (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
              >['endpointslices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
          .namespaces(params)
          .endpointslices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
