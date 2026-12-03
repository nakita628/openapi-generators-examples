import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getGetV1beta1ProjectsProjectIdZonesZoneClustersKey(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1beta1ProjectsProjectIdZonesZoneClusters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ProjectsProjectIdZonesZoneClusters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersKey() {
  return ['v1beta1', '/v1beta1/projects/{projectId}/zones/{zone}/clusters', 'POST'] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdKey(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1beta1ProjectsProjectIdZonesZoneClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ProjectsProjectIdZonesZoneClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1beta1ProjectsProjectIdZonesZoneClustersClusterIdKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    'PUT',
  ] as const
}

export function usePutV1beta1ProjectsProjectIdZonesZoneClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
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
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1beta1ProjectsProjectIdZonesZoneClustersClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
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
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    'DELETE',
  ] as const
}

export function useDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/addons',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddons<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['addons']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['addons']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['addons']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['addons']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['addons']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['addons']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['addons']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['addons']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['addons']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/legacyAbac',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbac<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['legacyAbac']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['legacyAbac']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['legacyAbac']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['legacyAbac']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['legacyAbac']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['legacyAbac']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['legacyAbac']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['legacyAbac']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['legacyAbac']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .legacyAbac.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/locations',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['locations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['locations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['locations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['locations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['locations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['locations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['locations']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['locations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['locations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/logging',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLogging<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['logging']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['logging']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['logging']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['logging']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['logging']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['logging']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['logging']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['logging']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['logging']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .logging.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/master',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['master']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['master']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['master']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['master']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['master']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['master']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['master']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['master']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['master']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .master.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/monitoring',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoring<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['monitoring']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['monitoring']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['monitoring']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['monitoring']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['monitoring']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['monitoring']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['monitoring']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['monitoring']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['monitoring']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .monitoring.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsKey(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdKey(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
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
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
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
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}',
    'DELETE',
  ] as const
}

export function useDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/autoscaling',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']
        >['autoscaling']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['autoscaling']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['autoscaling']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['autoscaling']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['autoscaling']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['autoscaling']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['autoscaling']['post']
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
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['autoscaling']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['autoscaling']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools(params4)
          .autoscaling.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setManagement',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagement<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']
        >['setManagement']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['setManagement']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setManagement']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setManagement']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['setManagement']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setManagement']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setManagement']['post']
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
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['setManagement']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['setManagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools(params4)
          .setManagement.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setSize',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']
        >['setSize']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['setSize']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setSize']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setSize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['setSize']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setSize']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['setSize']['post']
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
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['setSize']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['setSize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools(params4)
          .setSize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/update',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['nodePools']
        >['update']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['update']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['nodePools']
            >['update']['post']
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['nodePools']
          >['update']['post']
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
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
                >['nodePools']
              >['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .nodePools(params4)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/resourceLabels',
    'POST',
  ] as const
}

export function usePostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['resourceLabels']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['resourceLabels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['resourceLabels']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['resourceLabels']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
            >['resourceLabels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['resourceLabels']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
          >['resourceLabels']['post']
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
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['resourceLabels']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
              >['resourceLabels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .clusters(params3)
          .resourceLabels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1ProjectsProjectIdZonesZoneOperationsKey(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/operations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1beta1ProjectsProjectIdZonesZoneOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneOperationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ProjectsProjectIdZonesZoneOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneOperationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdKey(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/operations/{operationId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1beta1ProjectsProjectIdZonesZoneOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .operations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ProjectsProjectIdZonesZoneOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .operations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1ProjectsProjectIdZonesZoneServerconfigKey(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/serverconfig',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1beta1ProjectsProjectIdZonesZoneServerconfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneServerconfigKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .serverconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ProjectsProjectIdZonesZoneServerconfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ProjectsProjectIdZonesZoneServerconfigKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1
          .projects(params)
          .zones(params2)
          .serverconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1NameKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}', params, keyArgs] as const
}

export function useGetV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1beta1NameKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PUT'] as const
}

export function usePutV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1beta1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1beta1>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1beta1NameKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1beta1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1NameServerConfigKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/serverConfig', params, keyArgs] as const
}

export function useGetV1beta1NameServerConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1NameServerConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).serverConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1NameServerConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1NameServerConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).serverConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1ParentWellKnownOpenidConfigurationKey(
  params: Parameters<typeof client.v1beta1>[0],
) {
  return ['v1beta1', '/v1beta1/{parent}/.well-known/openid-configuration', params] as const
}

export function useGetV1beta1ParentWellKnownOpenidConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentWellKnownOpenidConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1beta1(params)
          ['.well-known']['openid-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ParentWellKnownOpenidConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentWellKnownOpenidConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1beta1(params)
          ['.well-known']['openid-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1ParentAggregatedUsableSubnetworksKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/aggregated/usableSubnetworks', params, keyArgs] as const
}

export function useGetV1beta1ParentAggregatedUsableSubnetworks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentAggregatedUsableSubnetworksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1beta1(params)
          .aggregated.usableSubnetworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ParentAggregatedUsableSubnetworks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentAggregatedUsableSubnetworksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v1beta1(params)
          .aggregated.usableSubnetworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1ParentClustersKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/clusters', params, keyArgs] as const
}

export function useGetV1beta1ParentClusters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentClustersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ParentClusters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentClustersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta1ParentClustersKey() {
  return ['v1beta1', '/v1beta1/{parent}/clusters', 'POST'] as const
}

export function usePostV1beta1ParentClusters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1ParentClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1(params).clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1ParentJwksKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{parent}/jwks', params] as const
}

export function useGetV1beta1ParentJwks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['jwks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentJwksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ParentJwks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['jwks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentJwksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1ParentLocationsKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{parent}/locations', params] as const
}

export function useGetV1beta1ParentLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentLocationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ParentLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentLocationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta1ParentNodePoolsKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/nodePools', params, keyArgs] as const
}

export function useGetV1beta1ParentNodePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentNodePoolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).nodePools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ParentNodePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentNodePoolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).nodePools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta1ParentNodePoolsKey() {
  return ['v1beta1', '/v1beta1/{parent}/nodePools', 'POST'] as const
}

export function usePostV1beta1ParentNodePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1ParentNodePoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1(params).nodePools.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta1ParentOperationsKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/operations', params, keyArgs] as const
}

export function useGetV1beta1ParentOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta1ParentOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta1ParentOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta1(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
