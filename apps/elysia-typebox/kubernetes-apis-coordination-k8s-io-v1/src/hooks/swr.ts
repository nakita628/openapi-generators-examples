import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisCoordinationK8sIoV1IndexKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/'] as const
}

export function useGetApisCoordinationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCoordinationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCoordinationK8sIoV1LeasesKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/leases'] as const
}

export function useGetApisCoordinationK8sIoV1Leases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1LeasesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['coordination.k8s.io'].v1.leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCoordinationK8sIoV1Leases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1LeasesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['coordination.k8s.io'].v1.leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases',
    params,
    keyArgs,
  ] as const
}

export function useGetApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisCoordinationK8sIoV1NamespacesNamespaceLeasesKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases', 'POST'] as const
}

export function usePostApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisCoordinationK8sIoV1NamespacesNamespaceLeasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['post']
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
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases', 'DELETE'] as const
}

export function useDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['delete']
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
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
) {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey() {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    'PUT',
  ] as const
}

export function usePutApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey() {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey() {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1
          .namespaces(params)
          .leases(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCoordinationK8sIoV1WatchLeasesKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/watch/leases'] as const
}

export function useGetApisCoordinationK8sIoV1WatchLeases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1WatchLeasesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['coordination.k8s.io'].v1.watch.leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCoordinationK8sIoV1WatchLeases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1WatchLeasesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['coordination.k8s.io'].v1.watch.leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/watch/namespaces/{namespace}/leases',
    params,
  ] as const
}

export function useGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
      >['leases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1.watch
          .namespaces(params)
          .leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
      >['leases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
            >['leases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1.watch
          .namespaces(params)
          .leases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
  >[0],
) {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/watch/namespaces/{namespace}/leases/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
              >['leases']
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
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameKey(params, params2)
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
                (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
              >['leases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1.watch
          .namespaces(params)
          .leases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
              >['leases']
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
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameKey(params, params2)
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
                (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
              >['leases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['coordination.k8s.io'].v1.watch
          .namespaces(params)
          .leases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
