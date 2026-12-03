import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getAquiferCodesDemandIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['aquifer-codes']['demand']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquiferCodesDemandIndexQueryKey>
  >({
    queryKey: getAquiferCodesDemandIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['aquifer-codes'].demand.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesDemandIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['demand']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAquiferCodesDemandIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAquiferCodesDemandIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesDemandIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['demand']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAquiferCodesDemandIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAquiferCodesMaterialsIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/materials/', keyArgs] as const
}

export function getAquiferCodesMaterialsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquiferCodesMaterialsIndexQueryKey>
  >({
    queryKey: getAquiferCodesMaterialsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['aquifer-codes'].materials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesMaterialsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAquiferCodesMaterialsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAquiferCodesMaterialsIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesMaterialsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAquiferCodesMaterialsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAquiferCodesProductivityIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['productivity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/productivity/', keyArgs] as const
}

export function getAquiferCodesProductivityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['aquifer-codes']['productivity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquiferCodesProductivityIndexQueryKey>
  >({
    queryKey: getAquiferCodesProductivityIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['aquifer-codes'].productivity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesProductivityIndexQueryKey>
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
      ...getAquiferCodesProductivityIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAquiferCodesProductivityIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesProductivityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['productivity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAquiferCodesProductivityIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getAquiferCodesQualityConcernsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['aquifer-codes']['quality-concerns']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquiferCodesQualityConcernsIndexQueryKey>
  >({
    queryKey: getAquiferCodesQualityConcernsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['aquifer-codes']['quality-concerns'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesQualityConcernsIndexQueryKey>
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
      ...getAquiferCodesQualityConcernsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAquiferCodesQualityConcernsIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesQualityConcernsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['quality-concerns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAquiferCodesQualityConcernsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getAquiferCodesSubtypesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['aquifer-codes']['subtypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquiferCodesSubtypesIndexQueryKey>
  >({
    queryKey: getAquiferCodesSubtypesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['aquifer-codes'].subtypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesSubtypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['subtypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAquiferCodesSubtypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAquiferCodesSubtypesIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesSubtypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['subtypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAquiferCodesSubtypesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAquiferCodesVulnerabilityIndexQueryKey(
  options?: Parameters<(typeof client)['aquifer-codes']['vulnerability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifer-codes', '/aquifer-codes/vulnerability/', keyArgs] as const
}

export function getAquiferCodesVulnerabilityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['aquifer-codes']['vulnerability']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquiferCodesVulnerabilityIndexQueryKey>
  >({
    queryKey: getAquiferCodesVulnerabilityIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['aquifer-codes'].vulnerability.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesVulnerabilityIndexQueryKey>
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
      ...getAquiferCodesVulnerabilityIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAquiferCodesVulnerabilityIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesVulnerabilityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['vulnerability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAquiferCodesVulnerabilityIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getAquiferCodesWaterUseIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['aquifer-codes']['water-use']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquiferCodesWaterUseIndexQueryKey>
  >({
    queryKey: getAquiferCodesWaterUseIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['aquifer-codes']['water-use'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesWaterUseIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['water-use']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAquiferCodesWaterUseIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAquiferCodesWaterUseIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquiferCodesWaterUseIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['water-use']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAquiferCodesWaterUseIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAquifersIndexQueryKey(options?: Parameters<typeof client.aquifers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifers', '/aquifers/', keyArgs] as const
}

export function getAquifersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.get>>['error'], null>,
>(options?: Parameters<typeof client.aquifers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAquifersIndexQueryKey>
  >({
    queryKey: getAquifersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aquifers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAquifersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAquifersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAquifersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAquifersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAquifersNamesIndexQueryKey(
  options?: Parameters<typeof client.aquifers.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aquifers', '/aquifers/names/', keyArgs] as const
}

export function getAquifersNamesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.names.get>>['error'], null>,
>(options?: Parameters<typeof client.aquifers.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAquifersNamesIndexQueryKey>
  >({
    queryKey: getAquifersNamesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aquifers.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAquifersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersNamesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAquifersNamesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAquifersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersNamesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAquifersNamesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAquifersAquiferIdIndexQueryKey(params: Parameters<typeof client.aquifers>[0]) {
  return ['aquifers', '/aquifers/{aquifer_id}/', params] as const
}

export function getAquifersAquiferIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aquifers>[0],
  options?: Parameters<ReturnType<typeof client.aquifers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquifersAquiferIdIndexQueryKey>
  >({
    queryKey: getAquifersAquiferIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .aquifers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAquifersAquiferIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aquifers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersAquiferIdIndexQueryKey>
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
      ...getAquifersAquiferIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAquifersAquiferIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aquifers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersAquiferIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aquifers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAquifersAquiferIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAquifersAquiferIdFilesQueryKey(params: Parameters<typeof client.aquifers>[0]) {
  return ['aquifers', '/aquifers/{aquifer_id}/files', params] as const
}

export function getAquifersAquiferIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aquifers>[0],
  options?: Parameters<ReturnType<typeof client.aquifers>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAquifersAquiferIdFilesQueryKey>
  >({
    queryKey: getAquifersAquiferIdFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .aquifers(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.aquifers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersAquiferIdFilesQueryKey>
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
      ...getAquifersAquiferIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAquifersAquiferIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aquifers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAquifersAquiferIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aquifers>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAquifersAquiferIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCitiesDrillersIndexQueryKey() {
  return ['cities', '/cities/drillers/'] as const
}

export function getCitiesDrillersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.drillers.get>>['error'], null>,
>(options?: Parameters<typeof client.cities.drillers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCitiesDrillersIndexQueryKey>
  >({
    queryKey: getCitiesDrillersIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cities.drillers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCitiesDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.drillers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCitiesDrillersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.drillers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCitiesDrillersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCitiesDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.drillers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCitiesDrillersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.drillers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCitiesDrillersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCitiesInstallersIndexQueryKey() {
  return ['cities', '/cities/installers/'] as const
}

export function getCitiesInstallersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cities.installers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.installers.get>>['error'], null>,
>(options?: Parameters<typeof client.cities.installers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cities.installers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCitiesInstallersIndexQueryKey>
  >({
    queryKey: getCitiesInstallersIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cities.installers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cities.installers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCitiesInstallersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.installers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCitiesInstallersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCitiesInstallersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.cities.installers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.installers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cities.installers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCitiesInstallersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.installers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCitiesInstallersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDrillersIndexQueryKey(options?: Parameters<typeof client.drillers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drillers', '/drillers/', keyArgs] as const
}

export function getDrillersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.get>>['error'], null>,
>(options?: Parameters<typeof client.drillers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDrillersIndexQueryKey>
  >({
    queryKey: getDrillersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.drillers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrillersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDrillersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrillersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDrillersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDrillersNamesIndexQueryKey(
  options?: Parameters<typeof client.drillers.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drillers', '/drillers/names/', keyArgs] as const
}

export function getDrillersNamesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.names.get>>['error'], null>,
>(options?: Parameters<typeof client.drillers.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDrillersNamesIndexQueryKey>
  >({
    queryKey: getDrillersNamesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.drillers.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDrillersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrillersNamesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDrillersNamesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrillersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrillersNamesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDrillersNamesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDrillersPersonGuidFilesIndexQueryKey(
  params: Parameters<typeof client.drillers>[0],
) {
  return ['drillers', '/drillers/{person_guid}/files/', params] as const
}

export function getDrillersPersonGuidFilesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.drillers>[0],
  options?: Parameters<ReturnType<typeof client.drillers>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDrillersPersonGuidFilesIndexQueryKey>
  >({
    queryKey: getDrillersPersonGuidFilesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .drillers(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.drillers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDrillersPersonGuidFilesIndexQueryKey>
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
      ...getDrillersPersonGuidFilesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDrillersPersonGuidFilesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.drillers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDrillersPersonGuidFilesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.drillers>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDrillersPersonGuidFilesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKeycloakQueryKey() {
  return ['keycloak', '/keycloak'] as const
}

export function getKeycloakQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keycloak.get>>['error'], null>,
>(options?: Parameters<typeof client.keycloak.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeycloakQueryKey>
  >({
    queryKey: getKeycloakQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keycloak.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeycloak<
  TData = Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keycloak.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeycloakQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keycloak.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeycloakQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeycloak<
  TData = Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keycloak.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeycloakQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keycloak.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeycloakQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubmissionsOptionsIndexQueryKey() {
  return ['submissions', '/submissions/options/'] as const
}

export function getSubmissionsOptionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.submissions.options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.options.get>>['error'], null>,
>(options?: Parameters<typeof client.submissions.options.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.submissions.options.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubmissionsOptionsIndexQueryKey>
  >({
    queryKey: getSubmissionsOptionsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.submissions.options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.submissions.options.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubmissionsOptionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.submissions.options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubmissionsOptionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubmissionsOptionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.submissions.options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.options.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.submissions.options.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubmissionsOptionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.submissions.options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubmissionsOptionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSurveysIndexQueryKey() {
  return ['surveys', '/surveys/'] as const
}

export function getSurveysIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.surveys.get>>['error'], null>,
>(options?: Parameters<typeof client.surveys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSurveysIndexQueryKey>
  >({
    queryKey: getSurveysIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.surveys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSurveysIndex<
  TData = Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.surveys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.surveys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSurveysIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSurveysIndex<
  TData = Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.surveys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.surveys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSurveysIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWellsIndexQueryKey(options?: Parameters<typeof client.wells.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wells', '/wells/', keyArgs] as const
}

export function getWellsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.get>>['error'], null>,
>(options?: Parameters<typeof client.wells.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWellsIndexQueryKey>
  >({
    queryKey: getWellsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wells.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWellsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWellsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWellsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWellsTagsIndexQueryKey(options?: Parameters<typeof client.wells.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wells', '/wells/tags/', keyArgs] as const
}

export function getWellsTagsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.wells.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWellsTagsIndexQueryKey>
  >({
    queryKey: getWellsTagsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wells.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWellsTagsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWellsTagsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellsTagsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellsTagsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWellsTagsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellsTagsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWellsTagFilesQueryKey(params: Parameters<typeof client.wells>[0]) {
  return ['wells', '/wells/{tag}/files', params] as const
}

export function getWellsTagFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wells>[0],
  options?: Parameters<ReturnType<typeof client.wells>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellsTagFilesQueryKey>
  >({
    queryKey: getWellsTagFilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wells(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wells>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellsTagFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellsTagFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellsTagFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wells>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellsTagFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellsTagFilesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWellsWellTagNumberQueryKey(params: Parameters<typeof client.wells>[0]) {
  return ['wells', '/wells/{well_tag_number}', params] as const
}

export function getWellsWellTagNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wells>[0],
  options?: Parameters<ReturnType<typeof client.wells>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWellsWellTagNumberQueryKey>
  >({
    queryKey: getWellsWellTagNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wells(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWellsWellTagNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wells>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellsWellTagNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellsWellTagNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellsWellTagNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wells>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellsWellTagNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellsWellTagNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
