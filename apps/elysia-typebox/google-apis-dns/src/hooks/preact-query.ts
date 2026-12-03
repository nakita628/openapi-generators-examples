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

export function getDnsKey() {
  return ['dns'] as const
}

export function getDnsV2ProjectsProjectLocationsLocationQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationQueryKey>
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey>
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZones<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['managedZones']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZones<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['managedZones']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesMutationKey() {
  return ['dns', '/dns/v2/projects/{project}/locations/{location}/managedZones', 'POST'] as const
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsV2ProjectsProjectLocationsLocationManagedZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsV2ProjectsProjectLocationsLocationManagedZones<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['managedZones']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['managedZones']['post']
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
  const mutationDefaults = getPostDnsV2ProjectsProjectLocationsLocationManagedZonesMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey>
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryOptions<TData, TError>(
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

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryOptions<TData, TError>(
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

export function getPutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    'PUT',
  ] as const
}

export function getPutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
  const mutationDefaults =
    getPutDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationOptions<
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

export function getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    'DELETE',
  ] as const
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
    getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationOptions<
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

export function getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    'PATCH',
  ] as const
}

export function getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['patch']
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
    getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey
    >
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
    'POST',
  ] as const
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .changes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['changes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']['post']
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
    getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes/{changeId}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['changes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey
    >
  >({
    queryKey:
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .changes(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['changes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['changes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['changes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['changes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey
    >
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .dnsKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['dnsKeys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['dnsKeys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys/{dnsKeyId}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['dnsKeys']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey
    >
  >({
    queryKey:
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .dnsKeys(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['dnsKeys']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['dnsKeys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['dnsKeys']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['dnsKeys']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey
    >
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['operations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['operations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations/{operation}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['operations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey
    >
  >({
    queryKey:
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .operations(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey>
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .rrsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
    'POST',
  ] as const
}

export function getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .rrsets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']['post']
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
    getPostDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey
    >
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .rrsets(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
          >['rrsets']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    'DELETE',
  ] as const
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .rrsets(params4)(params5)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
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
    getDeleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    'PATCH',
  ] as const
}

export function getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
              >['rrsets']
            >
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .managedZones(params3)
        .rrsets(params4)(params5)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
            >['rrsets']
          >
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']
              >
            >['patch']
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
    getPatchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationPoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey>
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationPolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationPoliciesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationPolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationPoliciesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDnsV2ProjectsProjectLocationsLocationPoliciesMutationKey() {
  return ['dns', '/dns/v2/projects/{project}/locations/{location}/policies', 'POST'] as const
}

export function getPostDnsV2ProjectsProjectLocationsLocationPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsV2ProjectsProjectLocationsLocationPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsV2ProjectsProjectLocationsLocationPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['post']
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
  const mutationDefaults = getPostDnsV2ProjectsProjectLocationsLocationPoliciesMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey>
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .policies(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryOptions<TData, TError>(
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

export function useSuspenseDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryOptions<TData, TError>(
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

export function getPutDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    'PUT',
  ] as const
}

export function getPutDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .policies(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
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
  const mutationDefaults = getPutDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationOptions<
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

export function getDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    'DELETE',
  ] as const
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .policies(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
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
    getDeleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationOptions<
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

export function getPatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    'PATCH',
  ] as const
}

export function getPatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .policies(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
            >['patch']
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
    getPatchDnsV2ProjectsProjectLocationsLocationPoliciesPolicyMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.dns.v2.projects>['locations']
          >['responsePolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey>
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationResponsePolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['responsePolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationResponsePolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['responsePolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
    'POST',
  ] as const
}

export function getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.dns.v2.projects>['locations']
          >['responsePolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsV2ProjectsProjectLocationsLocationResponsePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.dns.v2.projects>['locations']
        >['responsePolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.dns.v2.projects>['locations']
              >['responsePolicies']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.dns.v2.projects>['locations']
            >['responsePolicies']['post']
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
    getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey
    >
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    'PUT',
  ] as const
}

export function getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
  const mutationDefaults =
    getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationOptions<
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

export function getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    'DELETE',
  ] as const
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
    getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationOptions<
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

export function getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    'PATCH',
  ] as const
}

export function getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['patch']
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
    getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey
    >
  >({
    queryKey: getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
    'POST',
  ] as const
}

export function getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']['post']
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
    getPostDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesMutationOptions<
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

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey
    >
  >({
    queryKey:
      getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .rules(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
        >['rules']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    'PUT',
  ] as const
}

export function getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .rules(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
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
  const mutationDefaults =
    getPutDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationOptions<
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

export function getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    'DELETE',
  ] as const
}

export function getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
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
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .rules(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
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
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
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
    getDeleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationOptions<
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

export function getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationKey() {
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
    'PATCH',
  ] as const
}

export function getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
            >['rules']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns.v2
        .projects(params)
        .locations(params2)
        .responsePolicies(params3)
        .rules(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
          >['rules']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dns.v2.projects>[0],
  params2: Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']
            >['patch']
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
    getPatchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleMutationOptions<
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
