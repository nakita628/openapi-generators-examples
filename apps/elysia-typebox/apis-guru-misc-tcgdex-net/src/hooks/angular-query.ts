import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.cards>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCardsCardIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.categories>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCategoriesCategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDexIds<
  TData = Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDexIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dex-ids']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDexIdsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectDexIdsDexId<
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
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDexIdsDexIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectEnergyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['energy-types']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnergyTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectEnergyTypesEnergyType<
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
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnergyTypesEnergyTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectHp<
  TData = Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hp.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hp.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHpQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectHpHp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.hp>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHpHpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hp>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHpHpQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectIllustrators<
  TData = Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.illustrators.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIllustratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.illustrators.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIllustratorsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectIllustratorsIllustrator<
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
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIllustratorsIllustratorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectRarities<
  TData = Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rarities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRaritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rarities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRaritiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectRaritiesRarity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.rarities>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRaritiesRarityQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectRegulationMarks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegulationMarksQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectRegulationMarksRegulationMark<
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
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegulationMarksRegulationMarkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectRetreats<
  TData = Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retreats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetreatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retreats.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetreatsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectRetreatsRetreat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.retreats>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetreatsRetreatQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSeriesSerie<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.series>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSeriesSerieQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSets<
  TData = Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSetsSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsSetQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSetsSetCardLocalId<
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
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSetsSetCardLocalIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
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

export function injectStages<
  TData = Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stages.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStagesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStagesStage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.stages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStagesStageQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSuffixes<
  TData = Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suffixes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuffixesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suffixes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSuffixesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSuffixesSuffix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.suffixes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSuffixesSuffixQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectTrainerTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['trainer-types']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrainerTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectTrainerTypesTrainerType<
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
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTrainerTypesTrainerTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectTypes<
  TData = Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.types.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectTypesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.types>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTypesTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectVariants<
  TData = Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variants.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVariantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variants.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVariantsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectVariantsVariant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.variants>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVariantsVariantQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
