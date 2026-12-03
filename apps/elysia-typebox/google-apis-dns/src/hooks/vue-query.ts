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

export function getDnsKey() {
  return ['dns'] as const
}

export function getDnsV2ProjectsProjectLocationsLocationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/managedZones',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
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
        .projects(toValue(params))
        .locations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['changes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['changes']['get']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['changes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .changes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .changes(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['changes']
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['changes']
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['changes']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeIdQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .changes(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['dnsKeys']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .dnsKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['dnsKeys']['get']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['dnsKeys']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .dnsKeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .dnsKeys(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['dnsKeys']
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['dnsKeys']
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['dnsKeys']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyIdQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .dnsKeys(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['operations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['operations']['get']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['operations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .operations(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['operations']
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['operations']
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['operations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperationQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .operations(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >['rrsets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .rrsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']['get']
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
                  ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
                >['rrsets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .rrsets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .rrsets(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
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
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameTypeQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .managedZones(toValue(params3))
          .rrsets(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .rrsets(toValue(params4))(toValue(params5))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .managedZones(toValue(params3))
        .rrsets(toValue(params4))(toValue(params5))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
      >['rrsets']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['managedZones']
        >['rrsets']
      >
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
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.dns.v2.projects>['locations']
                    >['managedZones']
                  >['rrsets']
                >
              >['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/policies',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['policies']['get']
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
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['policies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationPoliciesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .policies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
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
        .projects(toValue(params))
        .locations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['policies']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .policies(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationPoliciesPolicyQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .policies(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .policies(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .policies(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .policies(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['policies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationResponsePoliciesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .responsePolicies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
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
        .projects(toValue(params))
        .locations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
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
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .responsePolicies(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >['rules']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
        .rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']['get']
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
                    ReturnType<typeof client.dns.v2.projects>['locations']
                  >['responsePolicies']
                >['rules']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .responsePolicies(toValue(params3))
          .rules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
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
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.dns.v2.projects>['locations']
                >['responsePolicies']
              >['rules']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dns.v2
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
        .rules(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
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
          ReturnType<
            typeof getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRuleQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dns.v2
          .projects(toValue(params))
          .locations(toValue(params2))
          .responsePolicies(toValue(params3))
          .rules(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
        .rules(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
        .rules(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
    >[0]
  >,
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
        .projects(toValue(params))
        .locations(toValue(params2))
        .responsePolicies(toValue(params3))
        .rules(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dns.v2.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns.v2.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.dns.v2.projects>['locations']>['responsePolicies']
      >['rules']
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
        { mutationFn?: unknown }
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
