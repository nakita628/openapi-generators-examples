import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAquiferCodesDemandIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['demand']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquiferCodesDemandIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['demand']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAquiferCodesDemandIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAquiferCodesMaterialsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['materials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquiferCodesMaterialsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['materials']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAquiferCodesMaterialsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAquiferCodesProductivityIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['productivity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquiferCodesProductivityIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['productivity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAquiferCodesProductivityIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAquiferCodesQualityConcernsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['quality-concerns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquiferCodesQualityConcernsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['quality-concerns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAquiferCodesQualityConcernsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAquiferCodesSubtypesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['subtypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquiferCodesSubtypesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['subtypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAquiferCodesSubtypesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAquiferCodesVulnerabilityIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['vulnerability']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquiferCodesVulnerabilityIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['vulnerability']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAquiferCodesVulnerabilityIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAquiferCodesWaterUseIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['aquifer-codes']['water-use']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquiferCodesWaterUseIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['aquifer-codes']['water-use']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAquiferCodesWaterUseIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAquifersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.aquifers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAquifersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAquifersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAquifersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aquifers.names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.aquifers.names.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAquifersNamesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aquifers.names.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAquifersNamesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAquifersAquiferIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.aquifers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aquifers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquifersAquiferIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aquifers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAquifersAquiferIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAquifersAquiferIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.aquifers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aquifers>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAquifersAquiferIdFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aquifers>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAquifersAquiferIdFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCitiesDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.drillers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cities.drillers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCitiesDrillersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.drillers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCitiesDrillersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCitiesInstallersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.cities.installers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cities.installers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cities.installers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCitiesInstallersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cities.installers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCitiesInstallersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDrillersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.drillers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDrillersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDrillersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDrillersNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drillers.names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.drillers.names.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDrillersNamesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drillers.names.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDrillersNamesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDrillersPersonGuidFilesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.drillers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drillers>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDrillersPersonGuidFilesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.drillers>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDrillersPersonGuidFilesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createKeycloak<
  TData = Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keycloak.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.keycloak.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKeycloakQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keycloak.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeycloakQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSubmissionsOptionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.submissions.options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.options.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.submissions.options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubmissionsOptionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.submissions.options.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubmissionsOptionsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSurveysIndex<
  TData = Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.surveys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.surveys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSurveysIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.surveys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSurveysIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createWellsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.wells.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWellsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createWellsTagsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wells.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.wells.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWellsTagsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wells.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellsTagsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createWellsTagFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.wells>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wells>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellsTagFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellsTagFilesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createWellsWellTagNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.wells>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wells>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWellsWellTagNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wells>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellsWellTagNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
