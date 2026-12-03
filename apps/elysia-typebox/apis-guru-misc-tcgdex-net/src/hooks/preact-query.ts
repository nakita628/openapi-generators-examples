import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCardsKey() {
  return ['cards'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getDexIdsKey() {
  return ['dex-ids'] as const
}

export function getEnergyTypesKey() {
  return ['energy-types'] as const
}

export function getHpKey() {
  return ['hp'] as const
}

export function getIllustratorsKey() {
  return ['illustrators'] as const
}

export function getRaritiesKey() {
  return ['rarities'] as const
}

export function getRegulationMarksKey() {
  return ['regulation-marks'] as const
}

export function getRetreatsKey() {
  return ['retreats'] as const
}

export function getSeriesKey() {
  return ['series'] as const
}

export function getSetsKey() {
  return ['sets'] as const
}

export function getStagesKey() {
  return ['stages'] as const
}

export function getSuffixesKey() {
  return ['suffixes'] as const
}

export function getTrainerTypesKey() {
  return ['trainer-types'] as const
}

export function getTypesKey() {
  return ['types'] as const
}

export function getVariantsKey() {
  return ['variants'] as const
}

export function getCardsQueryKey() {
  return ['cards', '/cards'] as const
}

export function getCardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(options?: Parameters<typeof client.cards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsQueryKey>
  >({
    queryKey: getCardsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCardsCardIdQueryKey(params: Parameters<typeof client.cards>[0]) {
  return ['cards', '/cards/{cardId}', params] as const
}

export function getCardsCardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCardsCardIdQueryKey>
  >({
    queryKey: getCardsCardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCardsCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCardsCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCardsCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesQueryKey() {
  return ['categories', '/categories'] as const
}

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesCategoryQueryKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{category}', params] as const
}

export function getCategoriesCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesCategoryQueryKey>
  >({
    queryKey: getCategoriesCategoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesCategoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesCategoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDexIdsQueryKey() {
  return ['dex-ids', '/dex-ids'] as const
}

export function getDexIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['dex-ids']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDexIdsQueryKey>
  >({
    queryKey: getDexIdsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dex-ids'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDexIds<
  TData = Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDexIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dex-ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDexIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDexIds<
  TData = Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDexIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dex-ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDexIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDexIdsDexIdQueryKey(params: Parameters<(typeof client)['dex-ids']>[0]) {
  return ['dex-ids', '/dex-ids/{dexId}', params] as const
}

export function getDexIdsDexIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dex-ids']>[0],
  options?: Parameters<ReturnType<(typeof client)['dex-ids']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDexIdsDexIdQueryKey>
  >({
    queryKey: getDexIdsDexIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dex-ids'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDexIdsDexId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dex-ids']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDexIdsDexIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dex-ids']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDexIdsDexIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDexIdsDexId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dex-ids']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDexIdsDexIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dex-ids']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDexIdsDexIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEnergyTypesQueryKey() {
  return ['energy-types', '/energy-types'] as const
}

export function getEnergyTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['energy-types']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['energy-types']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['energy-types']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnergyTypesQueryKey>
  >({
    queryKey: getEnergyTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['energy-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnergyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['energy-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnergyTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['energy-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnergyTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnergyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['energy-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnergyTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['energy-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnergyTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEnergyTypesEnergyTypeQueryKey(
  params: Parameters<(typeof client)['energy-types']>[0],
) {
  return ['energy-types', '/energy-types/{energy-type}', params] as const
}

export function getEnergyTypesEnergyTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['energy-types']>[0],
  options?: Parameters<ReturnType<(typeof client)['energy-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnergyTypesEnergyTypeQueryKey>
  >({
    queryKey: getEnergyTypesEnergyTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['energy-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnergyTypesEnergyType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['energy-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnergyTypesEnergyTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['energy-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnergyTypesEnergyTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnergyTypesEnergyType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['energy-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnergyTypesEnergyTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['energy-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnergyTypesEnergyTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHpQueryKey() {
  return ['hp', '/hp'] as const
}

export function getHpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hp.get>>['error'], null>,
>(options?: Parameters<typeof client.hp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHpQueryKey>
  >({
    queryKey: getHpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHp<
  TData = Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHp<
  TData = Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHpHpQueryKey(params: Parameters<typeof client.hp>[0]) {
  return ['hp', '/hp/{hp}', params] as const
}

export function getHpHpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hp>[0],
  options?: Parameters<ReturnType<typeof client.hp>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHpHpQueryKey>
  >({
    queryKey: getHpHpQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hp(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHpHp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hp>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHpHpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hp>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHpHpQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHpHp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hp>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHpHpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hp>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHpHpQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIllustratorsQueryKey() {
  return ['illustrators', '/illustrators'] as const
}

export function getIllustratorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.illustrators.get>>['error'], null>,
>(options?: Parameters<typeof client.illustrators.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIllustratorsQueryKey>
  >({
    queryKey: getIllustratorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.illustrators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIllustrators<
  TData = Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.illustrators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIllustratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.illustrators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIllustratorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIllustrators<
  TData = Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.illustrators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIllustratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.illustrators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIllustratorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIllustratorsIllustratorQueryKey(
  params: Parameters<typeof client.illustrators>[0],
) {
  return ['illustrators', '/illustrators/{illustrator}', params] as const
}

export function getIllustratorsIllustratorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.illustrators>[0],
  options?: Parameters<ReturnType<typeof client.illustrators>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIllustratorsIllustratorQueryKey>
  >({
    queryKey: getIllustratorsIllustratorQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .illustrators(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIllustratorsIllustrator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.illustrators>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIllustratorsIllustratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.illustrators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIllustratorsIllustratorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIllustratorsIllustrator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.illustrators>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIllustratorsIllustratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.illustrators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIllustratorsIllustratorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRaritiesQueryKey() {
  return ['rarities', '/rarities'] as const
}

export function getRaritiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rarities.get>>['error'], null>,
>(options?: Parameters<typeof client.rarities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRaritiesQueryKey>
  >({
    queryKey: getRaritiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rarities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRarities<
  TData = Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rarities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRaritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rarities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRaritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRarities<
  TData = Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rarities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRaritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rarities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRaritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRaritiesRarityQueryKey(params: Parameters<typeof client.rarities>[0]) {
  return ['rarities', '/rarities/{rarity}', params] as const
}

export function getRaritiesRarityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rarities>[0],
  options?: Parameters<ReturnType<typeof client.rarities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRaritiesRarityQueryKey>
  >({
    queryKey: getRaritiesRarityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rarities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRaritiesRarity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rarities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRaritiesRarityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rarities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRaritiesRarityQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRaritiesRarity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rarities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRaritiesRarityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rarities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRaritiesRarityQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRegulationMarksQueryKey() {
  return ['regulation-marks', '/regulation-marks'] as const
}

export function getRegulationMarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['regulation-marks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegulationMarksQueryKey>
  >({
    queryKey: getRegulationMarksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['regulation-marks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegulationMarks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegulationMarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['regulation-marks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegulationMarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegulationMarks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegulationMarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['regulation-marks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegulationMarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRegulationMarksRegulationMarkQueryKey(
  params: Parameters<(typeof client)['regulation-marks']>[0],
) {
  return ['regulation-marks', '/regulation-marks/{regulation-mark}', params] as const
}

export function getRegulationMarksRegulationMarkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['regulation-marks']>[0],
  options?: Parameters<ReturnType<(typeof client)['regulation-marks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegulationMarksRegulationMarkQueryKey>
  >({
    queryKey: getRegulationMarksRegulationMarkQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['regulation-marks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegulationMarksRegulationMark<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['regulation-marks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegulationMarksRegulationMarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['regulation-marks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRegulationMarksRegulationMarkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegulationMarksRegulationMark<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['regulation-marks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegulationMarksRegulationMarkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['regulation-marks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegulationMarksRegulationMarkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRetreatsQueryKey() {
  return ['retreats', '/retreats'] as const
}

export function getRetreatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retreats.get>>['error'], null>,
>(options?: Parameters<typeof client.retreats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetreatsQueryKey>
  >({
    queryKey: getRetreatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retreats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRetreats<
  TData = Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retreats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetreatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retreats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRetreatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRetreats<
  TData = Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retreats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetreatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retreats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRetreatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRetreatsRetreatQueryKey(params: Parameters<typeof client.retreats>[0]) {
  return ['retreats', '/retreats/{retreat}', params] as const
}

export function getRetreatsRetreatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.retreats>[0],
  options?: Parameters<ReturnType<typeof client.retreats>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetreatsRetreatQueryKey>
  >({
    queryKey: getRetreatsRetreatQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retreats(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRetreatsRetreat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.retreats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetreatsRetreatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retreats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRetreatsRetreatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRetreatsRetreat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.retreats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetreatsRetreatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retreats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRetreatsRetreatQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSeriesQueryKey() {
  return ['series', '/series'] as const
}

export function getSeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(options?: Parameters<typeof client.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesQueryKey>
  >({
    queryKey: getSeriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSeriesSerieQueryKey(params: Parameters<typeof client.series>[0]) {
  return ['series', '/series/{serie}', params] as const
}

export function getSeriesSerieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesSerieQueryKey>
  >({
    queryKey: getSeriesSerieQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .series(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSeriesSerie<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSeriesSerieQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSeriesSerie<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesSerieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSeriesSerieQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSetsQueryKey() {
  return ['sets', '/sets'] as const
}

export function getSetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.get>>['error'], null>,
>(options?: Parameters<typeof client.sets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetsQueryKey>
  >({
    queryKey: getSetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSets<
  TData = Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSets<
  TData = Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSetsSetQueryKey(params: Parameters<typeof client.sets>[0]) {
  return ['sets', '/sets/{set}', params] as const
}

export function getSetsSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sets>[0],
  options?: Parameters<ReturnType<typeof client.sets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetsSetQueryKey>
  >({
    queryKey: getSetsSetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSetsSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSetsSetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSetsSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSetsSetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSetsSetCardLocalIdQueryKey(
  params: Parameters<typeof client.sets>[0],
  params2: Parameters<ReturnType<typeof client.sets>>[0],
) {
  return ['sets', '/sets/{set}/{cardLocalId}', params, params2] as const
}

export function getSetsSetCardLocalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sets>[0],
  params2: Parameters<ReturnType<typeof client.sets>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sets>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSetsSetCardLocalIdQueryKey>
  >({
    queryKey: getSetsSetCardLocalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sets(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSetsSetCardLocalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sets>[0],
  params2: Parameters<ReturnType<typeof client.sets>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsSetCardLocalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sets>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSetsSetCardLocalIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSetsSetCardLocalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sets>[0],
  params2: Parameters<ReturnType<typeof client.sets>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsSetCardLocalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sets>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSetsSetCardLocalIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStagesQueryKey() {
  return ['stages', '/stages'] as const
}

export function getStagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stages.get>>['error'], null>,
>(options?: Parameters<typeof client.stages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStagesQueryKey>
  >({
    queryKey: getStagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStages<
  TData = Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStages<
  TData = Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStagesStageQueryKey(params: Parameters<typeof client.stages>[0]) {
  return ['stages', '/stages/{stage}', params] as const
}

export function getStagesStageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stages>[0],
  options?: Parameters<ReturnType<typeof client.stages>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStagesStageQueryKey>
  >({
    queryKey: getStagesStageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStagesStage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStagesStageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStagesStageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStagesStage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStagesStageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStagesStageQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuffixesQueryKey() {
  return ['suffixes', '/suffixes'] as const
}

export function getSuffixesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suffixes.get>>['error'], null>,
>(options?: Parameters<typeof client.suffixes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuffixesQueryKey>
  >({
    queryKey: getSuffixesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suffixes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuffixes<
  TData = Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suffixes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuffixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suffixes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuffixesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuffixes<
  TData = Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suffixes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuffixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suffixes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuffixesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuffixesSuffixQueryKey(params: Parameters<typeof client.suffixes>[0]) {
  return ['suffixes', '/suffixes/{suffix}', params] as const
}

export function getSuffixesSuffixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.suffixes>[0],
  options?: Parameters<ReturnType<typeof client.suffixes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuffixesSuffixQueryKey>
  >({
    queryKey: getSuffixesSuffixQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .suffixes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuffixesSuffix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.suffixes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuffixesSuffixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suffixes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuffixesSuffixQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuffixesSuffix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.suffixes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuffixesSuffixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suffixes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuffixesSuffixQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrainerTypesQueryKey() {
  return ['trainer-types', '/trainer-types'] as const
}

export function getTrainerTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['trainer-types']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['trainer-types']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['trainer-types']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrainerTypesQueryKey>
  >({
    queryKey: getTrainerTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['trainer-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrainerTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['trainer-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrainerTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['trainer-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrainerTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrainerTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['trainer-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrainerTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['trainer-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrainerTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrainerTypesTrainerTypeQueryKey(
  params: Parameters<(typeof client)['trainer-types']>[0],
) {
  return ['trainer-types', '/trainer-types/{trainer-type}', params] as const
}

export function getTrainerTypesTrainerTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['trainer-types']>[0],
  options?: Parameters<ReturnType<(typeof client)['trainer-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrainerTypesTrainerTypeQueryKey>
  >({
    queryKey: getTrainerTypesTrainerTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['trainer-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrainerTypesTrainerType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['trainer-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrainerTypesTrainerTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['trainer-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrainerTypesTrainerTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrainerTypesTrainerType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['trainer-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrainerTypesTrainerTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['trainer-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrainerTypesTrainerTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTypesQueryKey() {
  return ['types', '/types'] as const
}

export function getTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.types.get>>['error'], null>,
>(options?: Parameters<typeof client.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTypesQueryKey>
  >({
    queryKey: getTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTypes<
  TData = Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTypes<
  TData = Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTypesTypeQueryKey(params: Parameters<typeof client.types>[0]) {
  return ['types', '/types/{type}', params] as const
}

export function getTypesTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.types>[0],
  options?: Parameters<ReturnType<typeof client.types>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTypesTypeQueryKey>
  >({
    queryKey: getTypesTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTypesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.types>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTypesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTypesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.types>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTypesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVariantsQueryKey() {
  return ['variants', '/variants'] as const
}

export function getVariantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variants.get>>['error'], null>,
>(options?: Parameters<typeof client.variants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVariantsQueryKey>
  >({
    queryKey: getVariantsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.variants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVariants<
  TData = Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVariantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVariantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVariants<
  TData = Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVariantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVariantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVariantsVariantQueryKey(params: Parameters<typeof client.variants>[0]) {
  return ['variants', '/variants/{variant}', params] as const
}

export function getVariantsVariantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variants>[0],
  options?: Parameters<ReturnType<typeof client.variants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVariantsVariantQueryKey>
  >({
    queryKey: getVariantsVariantQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .variants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVariantsVariant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariantsVariantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVariantsVariantQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVariantsVariant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariantsVariantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVariantsVariantQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
