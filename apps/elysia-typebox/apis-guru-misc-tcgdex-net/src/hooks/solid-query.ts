import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCardsCardIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsCardIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategoriesCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesCategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDexIds<
  TData = Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDexIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dex-ids']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDexIdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDexIdsDexId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dex-ids']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDexIdsDexIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dex-ids']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDexIdsDexIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createEnergyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['energy-types']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnergyTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['energy-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnergyTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createEnergyTypesEnergyType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['energy-types']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnergyTypesEnergyTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['energy-types']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnergyTypesEnergyTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createHp<
  TData = Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hp.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHpHp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.hp>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHpHpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hp>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHpHpQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createIllustrators<
  TData = Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.illustrators.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIllustratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.illustrators.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIllustratorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createIllustratorsIllustrator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.illustrators>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIllustratorsIllustratorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.illustrators>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIllustratorsIllustratorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRarities<
  TData = Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rarities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRaritiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rarities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRaritiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRaritiesRarity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.rarities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRaritiesRarityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rarities>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRaritiesRarityQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createRegulationMarks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegulationMarksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['regulation-marks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegulationMarksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRegulationMarksRegulationMark<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['regulation-marks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegulationMarksRegulationMarkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['regulation-marks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegulationMarksRegulationMarkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRetreats<
  TData = Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retreats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRetreatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retreats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetreatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRetreatsRetreat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.retreats>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetreatsRetreatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retreats>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetreatsRetreatQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSeriesSerie<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSeriesSerieQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesSerieQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSets<
  TData = Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSetsSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSetsSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsSetQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSetsSetCardLocalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sets>[0],
  params2: () => Parameters<ReturnType<typeof client.sets>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSetsSetCardLocalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sets>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSetsSetCardLocalIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStages<
  TData = Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createStagesStage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.stages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStagesStageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStagesStageQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSuffixes<
  TData = Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suffixes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSuffixesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suffixes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSuffixesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSuffixesSuffix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.suffixes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSuffixesSuffixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suffixes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSuffixesSuffixQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTrainerTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['trainer-types']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrainerTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['trainer-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrainerTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTrainerTypesTrainerType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['trainer-types']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrainerTypesTrainerTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['trainer-types']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTrainerTypesTrainerTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTypes<
  TData = Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTypesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.types>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTypesTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.types>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTypesTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createVariants<
  TData = Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variants.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variants.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVariantsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createVariantsVariant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.variants>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVariantsVariantQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variants>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVariantsVariantQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
