import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisAppsV1IndexKey() {
  return ['apis', '/apis/apps/v1/'] as const
}

export function useGetApisAppsV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisAppsV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisAppsV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1ControllerrevisionsKey() {
  return ['apis', '/apis/apps/v1/controllerrevisions'] as const
}

export function useGetApisAppsV1Controllerrevisions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.controllerrevisions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1ControllerrevisionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1Controllerrevisions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.controllerrevisions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1ControllerrevisionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1DaemonsetsKey() {
  return ['apis', '/apis/apps/v1/daemonsets'] as const
}

export function useGetApisAppsV1Daemonsets<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.daemonsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1DaemonsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1Daemonsets<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.daemonsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1DaemonsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1DeploymentsKey() {
  return ['apis', '/apis/apps/v1/deployments'] as const
}

export function useGetApisAppsV1Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1DeploymentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1DeploymentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceControllerrevisionsKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
    params,
    keyArgs,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceControllerrevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceControllerrevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAppsV1NamespacesNamespaceControllerrevisionsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/controllerrevisions', 'POST'] as const
}

export function usePostApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAppsV1NamespacesNamespaceControllerrevisionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/controllerrevisions', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceControllerrevisionsNameKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceControllerrevisionsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceControllerrevisionsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceControllerrevisionsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceControllerrevisionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsNameKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceControllerrevisionsNameKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisAppsV1NamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceControllerrevisionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .controllerrevisions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceDaemonsetsKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets', params, keyArgs] as const
}

export function useGetApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDaemonsetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDaemonsetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAppsV1NamespacesNamespaceDaemonsetsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets', 'POST'] as const
}

export function usePostApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAppsV1NamespacesNamespaceDaemonsetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceDaemonsetsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceDaemonsetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceDaemonsetsNameKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDaemonsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDaemonsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceDaemonsetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceDaemonsetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceDaemonsetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceDaemonsetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}', 'PATCH'] as const
}

export function usePatchApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceDaemonsetsNameStatusKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDaemonsetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDaemonsetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatusKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status', 'PATCH'] as const
}

export function usePatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .daemonsets(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceDeploymentsKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments', params, keyArgs] as const
}

export function useGetApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAppsV1NamespacesNamespaceDeploymentsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments', 'POST'] as const
}

export function usePostApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAppsV1NamespacesNamespaceDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceDeploymentsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceDeploymentsNameKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceDeploymentsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}', 'PATCH'] as const
}

export function usePatchApisAppsV1NamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceDeploymentsNameScaleKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameScaleKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceDeploymentsNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['put']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .scale.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameScaleKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale', 'PATCH'] as const
}

export function usePatchApisAppsV1NamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceDeploymentsNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['scale']['patch']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['scale']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .scale.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceDeploymentsNameStatusKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceDeploymentsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceDeploymentsNameStatusKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceDeploymentsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatusKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .deployments(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceReplicasetsKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets', params, keyArgs] as const
}

export function useGetApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAppsV1NamespacesNamespaceReplicasetsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets', 'POST'] as const
}

export function usePostApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAppsV1NamespacesNamespaceReplicasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceReplicasetsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceReplicasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceReplicasetsNameKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceReplicasetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceReplicasetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceReplicasetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}', 'PATCH'] as const
}

export function usePatchApisAppsV1NamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceReplicasetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceReplicasetsNameScaleKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceReplicasetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceReplicasetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameScaleKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceReplicasetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceReplicasetsNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['put']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .scale.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameScaleKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale', 'PATCH'] as const
}

export function usePatchApisAppsV1NamespacesNamespaceReplicasetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceReplicasetsNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['scale']['patch']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['scale']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .scale.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceReplicasetsNameStatusKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceReplicasetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceReplicasetsNameStatusKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceReplicasetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatusKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .replicasets(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceStatefulsetsKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets', params, keyArgs] as const
}

export function useGetApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAppsV1NamespacesNamespaceStatefulsetsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets', 'POST'] as const
}

export function usePostApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAppsV1NamespacesNamespaceStatefulsetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceStatefulsetsKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceStatefulsetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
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
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceStatefulsetsNameKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceStatefulsetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAppsV1NamespacesNamespaceStatefulsetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}', 'DELETE'] as const
}

export function useDeleteApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisAppsV1NamespacesNamespaceStatefulsetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['delete']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}', 'PATCH'] as const
}

export function usePatchApisAppsV1NamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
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
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceStatefulsetsNameScaleKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameScaleKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceStatefulsetsNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['put']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .scale.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    'PATCH',
  ] as const
}

export function usePatchApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['scale']['patch']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['scale']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .scale.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1NamespacesNamespaceStatefulsetsNameStatusKey(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1NamespacesNamespaceStatefulsetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatusKey() {
  return ['apis', '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status', 'PUT'] as const
}

export function usePutApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusKey() {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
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
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(params)
          .statefulsets(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAppsV1ReplicasetsKey() {
  return ['apis', '/apis/apps/v1/replicasets'] as const
}

export function useGetApisAppsV1Replicasets<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.replicasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1ReplicasetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1Replicasets<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.replicasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1ReplicasetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1StatefulsetsKey() {
  return ['apis', '/apis/apps/v1/statefulsets'] as const
}

export function useGetApisAppsV1Statefulsets<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.statefulsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1StatefulsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1Statefulsets<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.statefulsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1StatefulsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchControllerrevisionsKey() {
  return ['apis', '/apis/apps/v1/watch/controllerrevisions'] as const
}

export function useGetApisAppsV1WatchControllerrevisions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.controllerrevisions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchControllerrevisionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.apps.v1.watch.controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchControllerrevisions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.controllerrevisions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchControllerrevisionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.apps.v1.watch.controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchDaemonsetsKey() {
  return ['apis', '/apis/apps/v1/watch/daemonsets'] as const
}

export function useGetApisAppsV1WatchDaemonsets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.daemonsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchDaemonsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchDaemonsets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.daemonsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchDaemonsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchDeploymentsKey() {
  return ['apis', '/apis/apps/v1/watch/deployments'] as const
}

export function useGetApisAppsV1WatchDeployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchDeploymentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchDeployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchDeploymentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions', params] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .controllerrevisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
  >[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .controllerrevisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .controllerrevisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceDaemonsetsKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets', params] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDaemonsetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDaemonsetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .daemonsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceDaemonsetsNameKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDaemonsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .daemonsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDaemonsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .daemonsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceDeploymentsKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/deployments', params] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDeploymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDeploymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceDeploymentsNameKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/deployments/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDeploymentsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceDeploymentsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceReplicasetsKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/replicasets', params] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceReplicasetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceReplicasetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceReplicasetsNameKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/replicasets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceReplicasetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .replicasets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceReplicasetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceReplicasetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .replicasets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceStatefulsetsKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets', params] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceStatefulsetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceStatefulsetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchNamespacesNamespaceStatefulsetsNameKey(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0],
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisAppsV1WatchNamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceStatefulsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .statefulsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchNamespacesNamespaceStatefulsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.apps.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchNamespacesNamespaceStatefulsetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(params)
          .statefulsets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchReplicasetsKey() {
  return ['apis', '/apis/apps/v1/watch/replicasets'] as const
}

export function useGetApisAppsV1WatchReplicasets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.replicasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchReplicasetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchReplicasets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.replicasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchReplicasetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAppsV1WatchStatefulsetsKey() {
  return ['apis', '/apis/apps/v1/watch/statefulsets'] as const
}

export function useGetApisAppsV1WatchStatefulsets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.statefulsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchStatefulsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAppsV1WatchStatefulsets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.apps.v1.watch.statefulsets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAppsV1WatchStatefulsetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.apps.v1.watch.statefulsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
