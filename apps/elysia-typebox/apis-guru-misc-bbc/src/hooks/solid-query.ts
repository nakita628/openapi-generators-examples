import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAvailabilitiesKey() {
  return ['availabilities'] as const
}

export function getBroadcastsKey() {
  return ['broadcasts'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getImagesKey() {
  return ['images'] as const
}

export function getItemsKey() {
  return ['items'] as const
}

export function getMasterBrandsKey() {
  return ['master_brands'] as const
}

export function getPeopleKey() {
  return ['people'] as const
}

export function getPipsKey() {
  return ['pips'] as const
}

export function getProgrammeDetailsKey() {
  return ['programme_details'] as const
}

export function getProgrammesKey() {
  return ['programmes'] as const
}

export function getPromotionsKey() {
  return ['promotions'] as const
}

export function getSchedulesKey() {
  return ['schedules'] as const
}

export function getSchemaKey() {
  return ['schema'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getVersionsKey() {
  return ['versions'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAvailabilitiesQueryKey(
  options?: Parameters<typeof client.availabilities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['availabilities', '/availabilities', keyArgs] as const
}

export function getAvailabilitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.availabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.availabilities.get>>['error'], null>,
>(options?: Parameters<typeof client.availabilities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.availabilities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAvailabilitiesQueryKey>
  >({
    queryKey: getAvailabilitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.availabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAvailabilities<
  TData = Extract<Awaited<ReturnType<typeof client.availabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.availabilities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.availabilities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAvailabilitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.availabilities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAvailabilitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBroadcastsQueryKey(options?: Parameters<typeof client.broadcasts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['broadcasts', '/broadcasts', keyArgs] as const
}

export function getBroadcastsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.get>>['error'], null>,
>(options?: Parameters<typeof client.broadcasts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBroadcastsQueryKey>
  >({
    queryKey: getBroadcastsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.broadcasts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBroadcasts<
  TData = Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.broadcasts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.broadcasts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBroadcastsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.broadcasts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBroadcastsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getImagesQueryKey(options?: Parameters<typeof client.images.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['images', '/images', keyArgs] as const
}

export function getImagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(options?: Parameters<typeof client.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesQueryKey>
  >({
    queryKey: getImagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createImages<
  TData = Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.images.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.images.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.images.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getItemsQueryKey(options?: Parameters<typeof client.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items', keyArgs] as const
}

export function getItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.items.get>>['error'], null>,
>(options?: Parameters<typeof client.items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsQueryKey>
  >({
    queryKey: getItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createItems<
  TData = Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMasterBrandsQueryKey(options?: Parameters<typeof client.master_brands.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master_brands', '/master_brands', keyArgs] as const
}

export function getMasterBrandsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.master_brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master_brands.get>>['error'], null>,
>(options?: Parameters<typeof client.master_brands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master_brands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterBrandsQueryKey>
  >({
    queryKey: getMasterBrandsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master_brands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMasterBrands<
  TData = Extract<Awaited<ReturnType<typeof client.master_brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master_brands.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.master_brands.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMasterBrandsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.master_brands.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterBrandsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPeopleQueryKey(options?: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(options?: Parameters<typeof client.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleQueryKey>
  >({
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPipsQueryKey(options?: Parameters<typeof client.pips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pips', '/pips', keyArgs] as const
}

export function getPipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pips.get>>['error'], null>,
>(options?: Parameters<typeof client.pips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPipsQueryKey>
  >({
    queryKey: getPipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPips<
  TData = Extract<Awaited<ReturnType<typeof client.pips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pips.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pips.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pips.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPipsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProgrammeDetailsQueryKey(
  options?: Parameters<typeof client.programme_details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['programme_details', '/programme_details', keyArgs] as const
}

export function getProgrammeDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.programme_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.programme_details.get>>['error'], null>,
>(options?: Parameters<typeof client.programme_details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.programme_details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProgrammeDetailsQueryKey>
  >({
    queryKey: getProgrammeDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.programme_details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProgrammeDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.programme_details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.programme_details.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.programme_details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProgrammeDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.programme_details.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProgrammeDetailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProgrammesQueryKey(options?: Parameters<typeof client.programmes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['programmes', '/programmes', keyArgs] as const
}

export function getProgrammesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.programmes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.programmes.get>>['error'], null>,
>(options?: Parameters<typeof client.programmes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.programmes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProgrammesQueryKey>
  >({
    queryKey: getProgrammesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.programmes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProgrammes<
  TData = Extract<Awaited<ReturnType<typeof client.programmes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.programmes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.programmes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProgrammesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.programmes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProgrammesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPromotionsQueryKey(options?: Parameters<typeof client.promotions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotions', '/promotions', keyArgs] as const
}

export function getPromotionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.promotions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotions.get>>['error'], null>,
>(options?: Parameters<typeof client.promotions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.promotions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPromotionsQueryKey>
  >({
    queryKey: getPromotionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.promotions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPromotions<
  TData = Extract<Awaited<ReturnType<typeof client.promotions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.promotions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPromotionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.promotions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPromotionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSchedulesQueryKey(options?: Parameters<typeof client.schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules', keyArgs] as const
}

export function getSchedulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesQueryKey>
  >({
    queryKey: getSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSchemaQueryKey() {
  return ['schema', '/schema'] as const
}

export function getSchemaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaQueryKey>
  >({
    queryKey: getSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchema<
  TData = Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServicesQueryKey(options?: Parameters<typeof client.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services', keyArgs] as const
}

export function getServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: Parameters<typeof client.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesQueryKey>
  >({
    queryKey: getServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1BrandsPidQueryKey(params: Parameters<typeof client.v1.brands>[0]) {
  return ['v1', '/v1/brands/{pid}', params] as const
}

export function getV1BrandsPidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.brands>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.brands>[0],
  options?: Parameters<ReturnType<typeof client.v1.brands>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brands>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrandsPidQueryKey>
  >({
    queryKey: getV1BrandsPidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .brands(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1BrandsPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.brands>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.brands>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.brands>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1BrandsPidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.brands>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1BrandsPidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1BrandsPidFranchisesIndexQueryKey(
  params: Parameters<typeof client.v1.brands>[0],
) {
  return ['v1', '/v1/brands/{pid}/franchises/', params] as const
}

export function getV1BrandsPidFranchisesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brands>['franchises']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brands>['franchises']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.brands>[0],
  options?: Parameters<ReturnType<typeof client.v1.brands>['franchises']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brands>['franchises']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrandsPidFranchisesIndexQueryKey>
  >({
    queryKey: getV1BrandsPidFranchisesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .brands(params)
        .franchises.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1BrandsPidFranchisesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brands>['franchises']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brands>['franchises']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.brands>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.brands>['franchises']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1BrandsPidFranchisesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.brands>['franchises']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1BrandsPidFranchisesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1EpisodesPidQueryKey(params: Parameters<typeof client.v1.episodes>[0]) {
  return ['v1', '/v1/episodes/{pid}', params] as const
}

export function getV1EpisodesPidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.episodes>[0],
  options?: Parameters<ReturnType<typeof client.v1.episodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EpisodesPidQueryKey>
  >({
    queryKey: getV1EpisodesPidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .episodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1EpisodesPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.episodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EpisodesPidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.episodes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EpisodesPidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1EpisodesPidAncestorsIndexQueryKey(
  params: Parameters<typeof client.v1.episodes>[0],
) {
  return ['v1', '/v1/episodes/{pid}/ancestors/', params] as const
}

export function getV1EpisodesPidAncestorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.episodes>[0],
  options?: Parameters<ReturnType<typeof client.v1.episodes>['ancestors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['ancestors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EpisodesPidAncestorsIndexQueryKey>
  >({
    queryKey: getV1EpisodesPidAncestorsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .episodes(params)
        .ancestors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1EpisodesPidAncestorsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['ancestors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.episodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['ancestors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EpisodesPidAncestorsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.episodes>['ancestors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1EpisodesPidAncestorsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1EpisodesPidFormatsIndexQueryKey(
  params: Parameters<typeof client.v1.episodes>[0],
) {
  return ['v1', '/v1/episodes/{pid}/formats/', params] as const
}

export function getV1EpisodesPidFormatsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['formats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.episodes>[0],
  options?: Parameters<ReturnType<typeof client.v1.episodes>['formats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['formats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EpisodesPidFormatsIndexQueryKey>
  >({
    queryKey: getV1EpisodesPidFormatsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .episodes(params)
        .formats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1EpisodesPidFormatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['formats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.episodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['formats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EpisodesPidFormatsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.episodes>['formats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1EpisodesPidFormatsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1EpisodesPidGenreGroupsIndexQueryKey(
  params: Parameters<typeof client.v1.episodes>[0],
) {
  return ['v1', '/v1/episodes/{pid}/genre_groups/', params] as const
}

export function getV1EpisodesPidGenreGroupsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.episodes>[0],
  options?: Parameters<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EpisodesPidGenreGroupsIndexQueryKey>
  >({
    queryKey: getV1EpisodesPidGenreGroupsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .episodes(params)
        .genre_groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1EpisodesPidGenreGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.episodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EpisodesPidGenreGroupsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.episodes>['genre_groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1EpisodesPidGenreGroupsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ImagesPidQueryKey(params: Parameters<typeof client.v1.images>[0]) {
  return ['v1', '/v1/images/{pid}', params] as const
}

export function getV1ImagesPidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.images>[0],
  options?: Parameters<ReturnType<typeof client.v1.images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImagesPidQueryKey>
  >({
    queryKey: getV1ImagesPidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ImagesPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ImagesPidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ImagesPidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1MasterBrandsMbidQueryKey(
  params: Parameters<typeof client.v1.master_brands>[0],
) {
  return ['v1', '/v1/master_brands/{mbid}', params] as const
}

export function getV1MasterBrandsMbidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.master_brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.master_brands>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.master_brands>[0],
  options?: Parameters<ReturnType<typeof client.v1.master_brands>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.master_brands>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MasterBrandsMbidQueryKey>
  >({
    queryKey: getV1MasterBrandsMbidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .master_brands(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1MasterBrandsMbid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.master_brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.master_brands>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.master_brands>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.master_brands>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1MasterBrandsMbidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.master_brands>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1MasterBrandsMbidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1PromotionsPidQueryKey(params: Parameters<typeof client.v1.promotions>[0]) {
  return ['v1', '/v1/promotions/{pid}', params] as const
}

export function getV1PromotionsPidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.promotions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.promotions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.promotions>[0],
  options?: Parameters<ReturnType<typeof client.v1.promotions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.promotions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PromotionsPidQueryKey>
  >({
    queryKey: getV1PromotionsPidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .promotions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1PromotionsPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.promotions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.promotions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.promotions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.promotions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PromotionsPidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.promotions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PromotionsPidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getVersionsQueryKey(options?: Parameters<typeof client.versions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['versions', '/versions', keyArgs] as const
}

export function getVersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionsQueryKey>
  >({
    queryKey: getVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.versions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
