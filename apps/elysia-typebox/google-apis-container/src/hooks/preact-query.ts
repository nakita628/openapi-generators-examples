import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey(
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

export function getV1beta1ProjectsProjectIdZonesZoneClustersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey>
  >({
    queryKey: getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ProjectsProjectIdZonesZoneClusters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ProjectsProjectIdZonesZoneClusters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersMutationKey() {
  return ['v1beta1', '/v1beta1/projects/{projectId}/zones/{zone}/clusters', 'POST'] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ProjectsProjectIdZonesZoneClustersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey(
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

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey>
  >({
    queryKey: getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ProjectsProjectIdZonesZoneClustersClusterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ProjectsProjectIdZonesZoneClustersClusterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    'PUT',
  ] as const
}

export function getPutV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    'DELETE',
  ] as const
}

export function getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/addons',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .addons.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/legacyAbac',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .legacyAbac.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/locations',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .locations.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/logging',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .logging.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/master',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .master.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/monitoring',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .monitoring.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey(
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

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey>
  >({
    queryKey: getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey(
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

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey
    >
  >({
    queryKey: getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
        >['nodePools']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}',
    'DELETE',
  ] as const
}

export function getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/autoscaling',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools(params4)
        .autoscaling.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setManagement',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools(params4)
        .setManagement.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setSize',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools(params4)
        .setSize.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/update',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .nodePools(params4)
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsMutationKey() {
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/resourceLabels',
    'POST',
  ] as const
}

export function getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .clusters(params3)
        .resourceLabels.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey(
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

export function getV1beta1ProjectsProjectIdZonesZoneOperationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey>
  >({
    queryKey: getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ProjectsProjectIdZonesZoneOperations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneOperationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ProjectsProjectIdZonesZoneOperations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneOperationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey(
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

export function getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey>
  >({
    queryKey: getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .operations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ProjectsProjectIdZonesZoneOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ProjectsProjectIdZonesZoneOperationsOperationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey(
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

export function getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey>
  >({
    queryKey: getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .projects(params)
        .zones(params2)
        .serverconfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ProjectsProjectIdZonesZoneServerconfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ProjectsProjectIdZonesZoneServerconfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1NameQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}', params, keyArgs] as const
}

export function getV1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameQueryKey>
  >({
    queryKey: getV1beta1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PUT'] as const
}

export function getPutV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1NameServerConfigQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/serverConfig', params, keyArgs] as const
}

export function getV1beta1NameServerConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameServerConfigQueryKey>
  >({
    queryKey: getV1beta1NameServerConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .serverConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1NameServerConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameServerConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1NameServerConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1NameServerConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameServerConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1NameServerConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentWellKnownOpenidConfigurationQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
) {
  return ['v1beta1', '/v1beta1/{parent}/.well-known/openid-configuration', params] as const
}

export function getV1beta1ParentWellKnownOpenidConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentWellKnownOpenidConfigurationQueryKey>
  >({
    queryKey: getV1beta1ParentWellKnownOpenidConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['.well-known']['openid-configuration'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentWellKnownOpenidConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentWellKnownOpenidConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentWellKnownOpenidConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentWellKnownOpenidConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentWellKnownOpenidConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentWellKnownOpenidConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentAggregatedUsableSubnetworksQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/aggregated/usableSubnetworks', params, keyArgs] as const
}

export function getV1beta1ParentAggregatedUsableSubnetworksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentAggregatedUsableSubnetworksQueryKey>
  >({
    queryKey: getV1beta1ParentAggregatedUsableSubnetworksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .aggregated.usableSubnetworks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentAggregatedUsableSubnetworks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentAggregatedUsableSubnetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentAggregatedUsableSubnetworksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentAggregatedUsableSubnetworks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentAggregatedUsableSubnetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentAggregatedUsableSubnetworksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentClustersQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/clusters', params, keyArgs] as const
}

export function getV1beta1ParentClustersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentClustersQueryKey>
  >({
    queryKey: getV1beta1ParentClustersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentClusters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentClustersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentClusters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentClustersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentClustersMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/clusters', 'POST'] as const
}

export function getPostV1beta1ParentClustersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentClusters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentClustersMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ParentJwksQueryKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{parent}/jwks', params] as const
}

export function getV1beta1ParentJwksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['jwks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentJwksQueryKey>
  >({
    queryKey: getV1beta1ParentJwksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .jwks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentJwks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1ParentJwksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentJwks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1ParentJwksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1beta1ParentLocationsQueryKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{parent}/locations', params] as const
}

export function getV1beta1ParentLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentLocationsQueryKey>
  >({
    queryKey: getV1beta1ParentLocationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentNodePoolsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/nodePools', params, keyArgs] as const
}

export function getV1beta1ParentNodePoolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentNodePoolsQueryKey>
  >({
    queryKey: getV1beta1ParentNodePoolsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .nodePools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentNodePools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentNodePoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentNodePoolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentNodePools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentNodePoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentNodePoolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentNodePoolsMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/nodePools', 'POST'] as const
}

export function getPostV1beta1ParentNodePoolsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentNodePoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).nodePools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentNodePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentNodePoolsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ParentOperationsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/operations', params, keyArgs] as const
}

export function getV1beta1ParentOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentOperationsQueryKey>
  >({
    queryKey: getV1beta1ParentOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
