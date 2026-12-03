import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCardsQueryOptions(options?: Parameters<typeof client.cards.get>[0]) {
  return {
    queryKey: getCardsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCards<
  TData = Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cards.get>>, { error: null }>['data'],
          ReturnType<typeof getCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCardsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cards.get({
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

export function getCardsCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
) {
  return ['cards', '/cards/{cardId}', toValue(params)] as const
}

export function getCardsCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getCardsCardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCardsCardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCardsCardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesQueryKey() {
  return ['categories', '/categories'] as const
}

export function getCategoriesQueryOptions(options?: Parameters<typeof client.categories.get>[0]) {
  return {
    queryKey: getCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.get({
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

export function getCategoriesCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
) {
  return ['categories', '/categories/{category}', toValue(params)] as const
}

export function getCategoriesCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesCategoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesCategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesCategoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDexIdsQueryKey() {
  return ['dex-ids', '/dex-ids'] as const
}

export function getDexIdsQueryOptions(options?: Parameters<(typeof client)['dex-ids']['get']>[0]) {
  return {
    queryKey: getDexIdsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['dex-ids'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDexIds<
  TData = Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['dex-ids']['get']>>, { error: null }>['data'],
          ReturnType<typeof getDexIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dex-ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDexIdsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['dex-ids'].get({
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

export function getDexIdsDexIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['dex-ids']>[0]>,
) {
  return ['dex-ids', '/dex-ids/{dexId}', toValue(params)] as const
}

export function getDexIdsDexIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['dex-ids']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['dex-ids']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDexIdsDexIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['dex-ids'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['dex-ids']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dex-ids']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDexIdsDexIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dex-ids']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDexIdsDexIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['dex-ids'](toValue(params)).get({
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

export function getEnergyTypesQueryKey() {
  return ['energy-types', '/energy-types'] as const
}

export function getEnergyTypesQueryOptions(
  options?: Parameters<(typeof client)['energy-types']['get']>[0],
) {
  return {
    queryKey: getEnergyTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['energy-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['energy-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnergyTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['energy-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnergyTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['energy-types'].get({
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

export function getEnergyTypesEnergyTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['energy-types']>[0]>,
) {
  return ['energy-types', '/energy-types/{energy-type}', toValue(params)] as const
}

export function getEnergyTypesEnergyTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['energy-types']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['energy-types']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnergyTypesEnergyTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['energy-types'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['energy-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['energy-types']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnergyTypesEnergyTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEnergyTypesEnergyTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['energy-types'](toValue(params)).get({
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

export function getHpQueryKey() {
  return ['hp', '/hp'] as const
}

export function getHpQueryOptions(options?: Parameters<typeof client.hp.get>[0]) {
  return {
    queryKey: getHpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHp<
  TData = Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hp.get>>, { error: null }>['data'],
          ReturnType<typeof getHpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hp.get({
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

export function getHpHpQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.hp>[0]>) {
  return ['hp', '/hp/{hp}', toValue(params)] as const
}

export function getHpHpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hp>[0]>,
  options?: Parameters<ReturnType<typeof client.hp>['get']>[0],
) {
  return {
    queryKey: computed(() => getHpHpQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hp(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHpHp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hp>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hp>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHpHpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hp>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHpHpQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hp(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIllustratorsQueryKey() {
  return ['illustrators', '/illustrators'] as const
}

export function getIllustratorsQueryOptions(
  options?: Parameters<typeof client.illustrators.get>[0],
) {
  return {
    queryKey: getIllustratorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.illustrators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIllustrators<
  TData = Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.illustrators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.illustrators.get>>, { error: null }>['data'],
          ReturnType<typeof getIllustratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.illustrators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIllustratorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.illustrators.get({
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

export function getIllustratorsIllustratorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.illustrators>[0]>,
) {
  return ['illustrators', '/illustrators/{illustrator}', toValue(params)] as const
}

export function getIllustratorsIllustratorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.illustrators>[0]>,
  options?: Parameters<ReturnType<typeof client.illustrators>['get']>[0],
) {
  return {
    queryKey: computed(() => getIllustratorsIllustratorQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .illustrators(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.illustrators>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.illustrators>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIllustratorsIllustratorQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIllustratorsIllustratorQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .illustrators(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRaritiesQueryKey() {
  return ['rarities', '/rarities'] as const
}

export function getRaritiesQueryOptions(options?: Parameters<typeof client.rarities.get>[0]) {
  return {
    queryKey: getRaritiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rarities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRarities<
  TData = Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rarities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rarities.get>>, { error: null }>['data'],
          ReturnType<typeof getRaritiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rarities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRaritiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rarities.get({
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

export function getRaritiesRarityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rarities>[0]>,
) {
  return ['rarities', '/rarities/{rarity}', toValue(params)] as const
}

export function getRaritiesRarityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rarities>[0]>,
  options?: Parameters<ReturnType<typeof client.rarities>['get']>[0],
) {
  return {
    queryKey: computed(() => getRaritiesRarityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rarities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRaritiesRarity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rarities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rarities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRaritiesRarityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rarities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRaritiesRarityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rarities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegulationMarksQueryKey() {
  return ['regulation-marks', '/regulation-marks'] as const
}

export function getRegulationMarksQueryOptions(
  options?: Parameters<(typeof client)['regulation-marks']['get']>[0],
) {
  return {
    queryKey: getRegulationMarksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['regulation-marks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['regulation-marks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegulationMarksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['regulation-marks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegulationMarksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['regulation-marks'].get({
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

export function getRegulationMarksRegulationMarkQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['regulation-marks']>[0]>,
) {
  return ['regulation-marks', '/regulation-marks/{regulation-mark}', toValue(params)] as const
}

export function getRegulationMarksRegulationMarkQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['regulation-marks']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['regulation-marks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegulationMarksRegulationMarkQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['regulation-marks'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['regulation-marks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['regulation-marks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegulationMarksRegulationMarkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRegulationMarksRegulationMarkQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['regulation-marks'](toValue(params)).get({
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

export function getRetreatsQueryKey() {
  return ['retreats', '/retreats'] as const
}

export function getRetreatsQueryOptions(options?: Parameters<typeof client.retreats.get>[0]) {
  return {
    queryKey: getRetreatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.retreats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRetreats<
  TData = Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retreats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.retreats.get>>, { error: null }>['data'],
          ReturnType<typeof getRetreatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retreats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRetreatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.retreats.get({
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

export function getRetreatsRetreatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.retreats>[0]>,
) {
  return ['retreats', '/retreats/{retreat}', toValue(params)] as const
}

export function getRetreatsRetreatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.retreats>[0]>,
  options?: Parameters<ReturnType<typeof client.retreats>['get']>[0],
) {
  return {
    queryKey: computed(() => getRetreatsRetreatQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .retreats(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRetreatsRetreat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.retreats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retreats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRetreatsRetreatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retreats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRetreatsRetreatQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .retreats(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSeriesQueryKey() {
  return ['series', '/series'] as const
}

export function getSeriesQueryOptions(options?: Parameters<typeof client.series.get>[0]) {
  return {
    queryKey: getSeriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.get({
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

export function getSeriesSerieQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
) {
  return ['series', '/series/{serie}', toValue(params)] as const
}

export function getSeriesSerieQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: Parameters<ReturnType<typeof client.series>['get']>[0],
) {
  return {
    queryKey: computed(() => getSeriesSerieQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .series(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesSerie<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.series>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.series>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.series>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSeriesSerieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSeriesSerieQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .series(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetsQueryKey() {
  return ['sets', '/sets'] as const
}

export function getSetsQueryOptions(options?: Parameters<typeof client.sets.get>[0]) {
  return {
    queryKey: getSetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSets<
  TData = Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sets.get>>, { error: null }>['data'],
          ReturnType<typeof getSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sets.get({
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

export function getSetsSetQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.sets>[0]>) {
  return ['sets', '/sets/{set}', toValue(params)] as const
}

export function getSetsSetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sets>[0]>,
  options?: Parameters<ReturnType<typeof client.sets>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetsSetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetsSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetsSetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetsSetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetsSetCardLocalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sets>>[0]>,
) {
  return ['sets', '/sets/{set}/{cardLocalId}', toValue(params), toValue(params2)] as const
}

export function getSetsSetCardLocalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sets>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sets>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetsSetCardLocalIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sets(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sets>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetsSetCardLocalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSetsSetCardLocalIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sets(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStagesQueryKey() {
  return ['stages', '/stages'] as const
}

export function getStagesQueryOptions(options?: Parameters<typeof client.stages.get>[0]) {
  return {
    queryKey: getStagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStages<
  TData = Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stages.get>>, { error: null }>['data'],
          ReturnType<typeof getStagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stages.get({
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

export function getStagesStageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stages>[0]>,
) {
  return ['stages', '/stages/{stage}', toValue(params)] as const
}

export function getStagesStageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stages>[0]>,
  options?: Parameters<ReturnType<typeof client.stages>['get']>[0],
) {
  return {
    queryKey: computed(() => getStagesStageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStagesStage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStagesStageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStagesStageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSuffixesQueryKey() {
  return ['suffixes', '/suffixes'] as const
}

export function getSuffixesQueryOptions(options?: Parameters<typeof client.suffixes.get>[0]) {
  return {
    queryKey: getSuffixesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suffixes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSuffixes<
  TData = Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suffixes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.suffixes.get>>, { error: null }>['data'],
          ReturnType<typeof getSuffixesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suffixes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSuffixesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suffixes.get({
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

export function getSuffixesSuffixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.suffixes>[0]>,
) {
  return ['suffixes', '/suffixes/{suffix}', toValue(params)] as const
}

export function getSuffixesSuffixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suffixes>[0]>,
  options?: Parameters<ReturnType<typeof client.suffixes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuffixesSuffixQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .suffixes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSuffixesSuffix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suffixes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suffixes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuffixesSuffixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suffixes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSuffixesSuffixQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .suffixes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrainerTypesQueryKey() {
  return ['trainer-types', '/trainer-types'] as const
}

export function getTrainerTypesQueryOptions(
  options?: Parameters<(typeof client)['trainer-types']['get']>[0],
) {
  return {
    queryKey: getTrainerTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['trainer-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['trainer-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrainerTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['trainer-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrainerTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['trainer-types'].get({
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

export function getTrainerTypesTrainerTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['trainer-types']>[0]>,
) {
  return ['trainer-types', '/trainer-types/{trainer-type}', toValue(params)] as const
}

export function getTrainerTypesTrainerTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['trainer-types']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['trainer-types']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTrainerTypesTrainerTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['trainer-types'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['trainer-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['trainer-types']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrainerTypesTrainerTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTrainerTypesTrainerTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['trainer-types'](toValue(params)).get({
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

export function getTypesQueryKey() {
  return ['types', '/types'] as const
}

export function getTypesQueryOptions(options?: Parameters<typeof client.types.get>[0]) {
  return {
    queryKey: getTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTypes<
  TData = Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.types.get>>, { error: null }>['data'],
          ReturnType<typeof getTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.types.get({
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

export function getTypesTypeQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.types>[0]>) {
  return ['types', '/types/{type}', toValue(params)] as const
}

export function getTypesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.types>[0]>,
  options?: Parameters<ReturnType<typeof client.types>['get']>[0],
) {
  return {
    queryKey: computed(() => getTypesTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTypesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.types>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTypesTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTypesTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVariantsQueryKey() {
  return ['variants', '/variants'] as const
}

export function getVariantsQueryOptions(options?: Parameters<typeof client.variants.get>[0]) {
  return {
    queryKey: getVariantsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.variants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVariants<
  TData = Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.variants.get>>, { error: null }>['data'],
          ReturnType<typeof getVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVariantsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.variants.get({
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

export function getVariantsVariantQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.variants>[0]>,
) {
  return ['variants', '/variants/{variant}', toValue(params)] as const
}

export function getVariantsVariantQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.variants>[0]>,
  options?: Parameters<ReturnType<typeof client.variants>['get']>[0],
) {
  return {
    queryKey: computed(() => getVariantsVariantQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .variants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVariantsVariant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVariantsVariantQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVariantsVariantQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .variants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
