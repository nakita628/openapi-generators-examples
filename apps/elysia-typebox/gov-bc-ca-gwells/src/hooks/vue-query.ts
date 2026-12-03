import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiTokenAuthKey() {
  return ['api-token-auth'] as const
}

export function getAquiferCodesKey() {
  return ['aquifer-codes'] as const
}

export function getAquifersKey() {
  return ['aquifers'] as const
}

export function getCitiesKey() {
  return ['cities'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDrillersKey() {
  return ['drillers'] as const
}

export function getKeycloakKey() {
  return ['keycloak'] as const
}

export function getSubmissionsKey() {
  return ['submissions'] as const
}

export function getSurveysKey() {
  return ['surveys'] as const
}

export function getWellsKey() {
  return ['wells'] as const
}

export function getAquiferCodesDemandIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['demand']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/demand/', keyArgs] as const
}

export function getAquiferCodesDemandIndexQueryOptions(
  options?: Parameters<(typeof client)['aquifer-codes']['demand']['get']>[0],
) {
  return {
    queryKey: getAquiferCodesDemandIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['aquifer-codes'].demand.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquiferCodesDemandIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquiferCodesDemandIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['demand']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquiferCodesDemandIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['aquifer-codes'].demand.get({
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

export function getAquiferCodesMaterialsIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/materials/', keyArgs] as const
}

export function getAquiferCodesMaterialsIndexQueryOptions(
  options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0],
) {
  return {
    queryKey: getAquiferCodesMaterialsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['aquifer-codes'].materials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquiferCodesMaterialsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquiferCodesMaterialsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquiferCodesMaterialsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['aquifer-codes'].materials.get({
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

export function getAquiferCodesProductivityIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['productivity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/productivity/', keyArgs] as const
}

export function getAquiferCodesProductivityIndexQueryOptions(
  options?: Parameters<(typeof client)['aquifer-codes']['productivity']['get']>[0],
) {
  return {
    queryKey: getAquiferCodesProductivityIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['aquifer-codes'].productivity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquiferCodesProductivityIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquiferCodesProductivityIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['productivity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquiferCodesProductivityIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['aquifer-codes'].productivity.get({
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

export function getAquiferCodesQualityConcernsIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['quality-concerns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/quality-concerns/', keyArgs] as const
}

export function getAquiferCodesQualityConcernsIndexQueryOptions(
  options?: Parameters<(typeof client)['aquifer-codes']['quality-concerns']['get']>[0],
) {
  return {
    queryKey: getAquiferCodesQualityConcernsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['aquifer-codes']['quality-concerns'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquiferCodesQualityConcernsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquiferCodesQualityConcernsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['quality-concerns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquiferCodesQualityConcernsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['aquifer-codes']['quality-concerns'].get({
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

export function getAquiferCodesSubtypesIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['subtypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/subtypes/', keyArgs] as const
}

export function getAquiferCodesSubtypesIndexQueryOptions(
  options?: Parameters<(typeof client)['aquifer-codes']['subtypes']['get']>[0],
) {
  return {
    queryKey: getAquiferCodesSubtypesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['aquifer-codes'].subtypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquiferCodesSubtypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquiferCodesSubtypesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['subtypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquiferCodesSubtypesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['aquifer-codes'].subtypes.get({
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

export function getAquiferCodesVulnerabilityIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['vulnerability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/vulnerability/', keyArgs] as const
}

export function getAquiferCodesVulnerabilityIndexQueryOptions(
  options?: Parameters<(typeof client)['aquifer-codes']['vulnerability']['get']>[0],
) {
  return {
    queryKey: getAquiferCodesVulnerabilityIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['aquifer-codes'].vulnerability.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquiferCodesVulnerabilityIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquiferCodesVulnerabilityIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['vulnerability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquiferCodesVulnerabilityIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['aquifer-codes'].vulnerability.get({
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

export function getAquiferCodesWaterUseIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['water-use']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/water-use/', keyArgs] as const
}

export function getAquiferCodesWaterUseIndexQueryOptions(
  options?: Parameters<(typeof client)['aquifer-codes']['water-use']['get']>[0],
) {
  return {
    queryKey: getAquiferCodesWaterUseIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['aquifer-codes']['water-use'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquiferCodesWaterUseIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquiferCodesWaterUseIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['water-use']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquiferCodesWaterUseIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['aquifer-codes']['water-use'].get({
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

export function getAquifersIndexQueryKey(options?: Parameters<typeof client.aquifers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifers', '/aquifers/', keyArgs] as const
}

export function getAquifersIndexQueryOptions(options?: Parameters<typeof client.aquifers.get>[0]) {
  return {
    queryKey: getAquifersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aquifers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquifersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
          ReturnType<typeof getAquifersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquifersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aquifers.get({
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

export function getAquifersNamesIndexQueryKey(
  options?: Parameters<typeof client.aquifers.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifers', '/aquifers/names/', keyArgs] as const
}

export function getAquifersNamesIndexQueryOptions(
  options?: Parameters<typeof client.aquifers.names.get>[0],
) {
  return {
    queryKey: getAquifersNamesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aquifers.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAquifersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
          ReturnType<typeof getAquifersNamesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAquifersNamesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aquifers.names.get({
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

export function getAquifersAquiferIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aquifers>[0]>,
) {
  return ['aquifers', '/aquifers/{aquifer_id}/', toValue(params)] as const
}

export function getAquifersAquiferIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aquifers>[0]>,
  options?: Parameters<ReturnType<typeof client.aquifers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAquifersAquiferIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .aquifers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAquifersAquiferIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aquifers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquifersAquiferIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aquifers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAquifersAquiferIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .aquifers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAquifersAquiferIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aquifers>[0]>,
) {
  return ['aquifers', '/aquifers/{aquifer_id}/files', toValue(params)] as const
}

export function getAquifersAquiferIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aquifers>[0]>,
  options?: Parameters<ReturnType<typeof client.aquifers>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getAquifersAquiferIdFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .aquifers(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAquifersAquiferIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aquifers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAquifersAquiferIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aquifers>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAquifersAquiferIdFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .aquifers(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCitiesDrillersIndexQueryKey() {
  return ['cities', '/cities/drillers/'] as const
}

export function getCitiesDrillersIndexQueryOptions(
  options?: Parameters<typeof client.cities.drillers.get>[0],
) {
  return {
    queryKey: getCitiesDrillersIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cities.drillers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCitiesDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.drillers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
          ReturnType<typeof getCitiesDrillersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.drillers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCitiesDrillersIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cities.drillers.get({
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

export function getCitiesInstallersIndexQueryKey() {
  return ['cities', '/cities/installers/'] as const
}

export function getCitiesInstallersIndexQueryOptions(
  options?: Parameters<typeof client.cities.installers.get>[0],
) {
  return {
    queryKey: getCitiesInstallersIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cities.installers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCitiesInstallersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.cities.installers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.installers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cities.installers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cities.installers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCitiesInstallersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.installers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCitiesInstallersIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cities.installers.get({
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

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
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

export function getDrillersIndexQueryKey(options?: Parameters<typeof client.drillers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drillers', '/drillers/', keyArgs] as const
}

export function getDrillersIndexQueryOptions(options?: Parameters<typeof client.drillers.get>[0]) {
  return {
    queryKey: getDrillersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.drillers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
          ReturnType<typeof getDrillersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDrillersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.drillers.get({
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

export function getDrillersNamesIndexQueryKey(
  options?: Parameters<typeof client.drillers.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drillers', '/drillers/names/', keyArgs] as const
}

export function getDrillersNamesIndexQueryOptions(
  options?: Parameters<typeof client.drillers.names.get>[0],
) {
  return {
    queryKey: getDrillersNamesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.drillers.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDrillersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
          ReturnType<typeof getDrillersNamesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDrillersNamesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.drillers.names.get({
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

export function getDrillersPersonGuidFilesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.drillers>[0]>,
) {
  return ['drillers', '/drillers/{person_guid}/files/', toValue(params)] as const
}

export function getDrillersPersonGuidFilesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.drillers>[0]>,
  options?: Parameters<ReturnType<typeof client.drillers>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getDrillersPersonGuidFilesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .drillers(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDrillersPersonGuidFilesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.drillers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDrillersPersonGuidFilesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.drillers>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDrillersPersonGuidFilesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .drillers(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKeycloakQueryKey() {
  return ['keycloak', '/keycloak'] as const
}

export function getKeycloakQueryOptions(options?: Parameters<typeof client.keycloak.get>[0]) {
  return {
    queryKey: getKeycloakQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.keycloak.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKeycloak<
  TData = Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keycloak.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
          ReturnType<typeof getKeycloakQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keycloak.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKeycloakQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.keycloak.get({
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

export function getSubmissionsOptionsIndexQueryKey() {
  return ['submissions', '/submissions/options/'] as const
}

export function getSubmissionsOptionsIndexQueryOptions(
  options?: Parameters<typeof client.submissions.options.get>[0],
) {
  return {
    queryKey: getSubmissionsOptionsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.submissions.options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubmissionsOptionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.submissions.options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.options.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.submissions.options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.submissions.options.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubmissionsOptionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.submissions.options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubmissionsOptionsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.submissions.options.get({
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

export function getSurveysIndexQueryKey() {
  return ['surveys', '/surveys/'] as const
}

export function getSurveysIndexQueryOptions(options?: Parameters<typeof client.surveys.get>[0]) {
  return {
    queryKey: getSurveysIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.surveys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSurveysIndex<
  TData = Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.surveys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
          ReturnType<typeof getSurveysIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.surveys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSurveysIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.surveys.get({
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

export function getWellsIndexQueryKey(options?: Parameters<typeof client.wells.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wells', '/wells/', keyArgs] as const
}

export function getWellsIndexQueryOptions(options?: Parameters<typeof client.wells.get>[0]) {
  return {
    queryKey: getWellsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wells.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWellsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
          ReturnType<typeof getWellsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWellsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wells.get({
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

export function getWellsTagsIndexQueryKey(options?: Parameters<typeof client.wells.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wells', '/wells/tags/', keyArgs] as const
}

export function getWellsTagsIndexQueryOptions(
  options?: Parameters<typeof client.wells.tags.get>[0],
) {
  return {
    queryKey: getWellsTagsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wells.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWellsTagsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getWellsTagsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWellsTagsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wells.tags.get({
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

export function getWellsTagFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wells>[0]>,
) {
  return ['wells', '/wells/{tag}/files', toValue(params)] as const
}

export function getWellsTagFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wells>[0]>,
  options?: Parameters<ReturnType<typeof client.wells>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getWellsTagFilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wells(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWellsTagFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wells>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWellsTagFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWellsTagFilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wells(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWellsWellTagNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wells>[0]>,
) {
  return ['wells', '/wells/{well_tag_number}', toValue(params)] as const
}

export function getWellsWellTagNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wells>[0]>,
  options?: Parameters<ReturnType<typeof client.wells>['get']>[0],
) {
  return {
    queryKey: computed(() => getWellsWellTagNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .wells(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWellsWellTagNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wells>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWellsWellTagNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWellsWellTagNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .wells(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
