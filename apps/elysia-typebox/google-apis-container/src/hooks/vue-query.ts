import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ProjectsProjectIdZonesZoneClustersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .projects(toValue(params))
          .zones(toValue(params2))
          .clusters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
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
        .projects(toValue(params))
        .zones(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .projects(toValue(params))
          .zones(toValue(params2))
          .clusters(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
    >['nodePools']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .nodePools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .projects(toValue(params))
          .zones(toValue(params2))
          .clusters(toValue(params3))
          .nodePools.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .nodePools(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .projects(toValue(params))
          .zones(toValue(params2))
          .clusters(toValue(params3))
          .nodePools(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .nodePools(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .nodePools(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .nodePools(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .nodePools(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
        .nodePools(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']
      >['nodePools']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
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
        .projects(toValue(params))
        .zones(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['clusters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/operations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .projects(toValue(params))
        .zones(toValue(params2))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ProjectsProjectIdZonesZoneOperationsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .projects(toValue(params))
          .zones(toValue(params2))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/operations/{operationId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .projects(toValue(params))
        .zones(toValue(params2))
        .operations(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['operations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .projects(toValue(params))
          .zones(toValue(params2))
          .operations(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/projects/{projectId}/zones/{zone}/serverconfig',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta1.projects>['zones']>['serverconfig']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .projects(toValue(params))
        .zones(toValue(params2))
        .serverconfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.projects>['zones']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1beta1.projects>['zones']
                >['serverconfig']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1beta1.projects>['zones']
                >['serverconfig']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ProjectsProjectIdZonesZoneServerconfigQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .projects(toValue(params))
          .zones(toValue(params2))
          .serverconfig.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}', toValue(params), keyArgs] as const
}

export function getV1beta1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PUT'] as const
}

export function getPutV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>) {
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
      const { data, error } = await client.v1beta1(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>) {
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
      const { data, error } = await client.v1beta1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/serverConfig', toValue(params), keyArgs] as const
}

export function getV1beta1NameServerConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['serverConfig']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1NameServerConfigQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .serverConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['serverConfig']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1NameServerConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1beta1NameServerConfigQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .serverConfig.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ParentWellKnownOpenidConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
) {
  return ['v1beta1', '/v1beta1/{parent}/.well-known/openid-configuration', toValue(params)] as const
}

export function getV1beta1ParentWellKnownOpenidConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentWellKnownOpenidConfigurationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        ['.well-known']['openid-configuration'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta1>['.well-known']['openid-configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentWellKnownOpenidConfigurationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentWellKnownOpenidConfigurationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          ['.well-known']['openid-configuration'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ParentAggregatedUsableSubnetworksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/{parent}/aggregated/usableSubnetworks',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1beta1ParentAggregatedUsableSubnetworksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentAggregatedUsableSubnetworksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .aggregated.usableSubnetworks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta1>['aggregated']['usableSubnetworks']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentAggregatedUsableSubnetworksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1ParentAggregatedUsableSubnetworksQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .aggregated.usableSubnetworks.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ParentClustersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/clusters', toValue(params), keyArgs] as const
}

export function getV1beta1ParentClustersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['clusters']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentClustersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['clusters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentClustersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentClustersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .clusters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>) {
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
      const { data, error } = await client.v1beta1(toValue(params)).clusters.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1beta1ParentJwksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
) {
  return ['v1beta1', '/v1beta1/{parent}/jwks', toValue(params)] as const
}

export function getV1beta1ParentJwksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['jwks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentJwksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .jwks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['jwks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentJwksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentJwksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .jwks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ParentLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
) {
  return ['v1beta1', '/v1beta1/{parent}/locations', toValue(params)] as const
}

export function getV1beta1ParentLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentLocationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentLocationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentLocationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ParentNodePoolsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/nodePools', toValue(params), keyArgs] as const
}

export function getV1beta1ParentNodePoolsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['nodePools']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentNodePoolsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .nodePools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['nodePools']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentNodePoolsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentNodePoolsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .nodePools.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>) {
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
      const { data, error } = await client.v1beta1(toValue(params)).nodePools.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/operations', toValue(params), keyArgs] as const
}

export function getV1beta1ParentOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentOperationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
