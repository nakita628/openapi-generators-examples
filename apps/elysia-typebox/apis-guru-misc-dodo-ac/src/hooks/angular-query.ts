import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getNhKey() {
  return ['nh'] as const
}

export function getVillagersKey() {
  return ['villagers'] as const
}

export function getNhArtQueryKey(options: Parameters<typeof client.nh.art.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/art', keyArgs] as const
}

export function getNhArtQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.art.get>>['error'], null>,
>(options: Parameters<typeof client.nh.art.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhArtQueryKey>
  >({
    queryKey: getNhArtQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.art.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhArt<
  TData = Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.art.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhArtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.art.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhArtQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhArtArtworkQueryKey(
  params: Parameters<typeof client.nh.art>[0],
  options: Parameters<ReturnType<typeof client.nh.art>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/art/{artwork}', params, keyArgs] as const
}

export function getNhArtArtworkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.art>[0],
  options: Parameters<ReturnType<typeof client.nh.art>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhArtArtworkQueryKey>
  >({
    queryKey: getNhArtArtworkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .art(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhArtArtwork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.art>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhArtArtworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.art>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhArtArtworkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhBugsQueryKey(options: Parameters<typeof client.nh.bugs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/bugs', keyArgs] as const
}

export function getNhBugsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.bugs.get>>['error'], null>,
>(options: Parameters<typeof client.nh.bugs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhBugsQueryKey>
  >({
    queryKey: getNhBugsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.bugs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhBugs<
  TData = Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.bugs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhBugsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.bugs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhBugsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhBugsBugQueryKey(
  params: Parameters<typeof client.nh.bugs>[0],
  options: Parameters<ReturnType<typeof client.nh.bugs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/bugs/{bug}', params, keyArgs] as const
}

export function getNhBugsBugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.bugs>[0],
  options: Parameters<ReturnType<typeof client.nh.bugs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhBugsBugQueryKey>
  >({
    queryKey: getNhBugsBugQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .bugs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhBugsBug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.bugs>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhBugsBugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.bugs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhBugsBugQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhClothingQueryKey(options: Parameters<typeof client.nh.clothing.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/clothing', keyArgs] as const
}

export function getNhClothingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.clothing.get>>['error'], null>,
>(options: Parameters<typeof client.nh.clothing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhClothingQueryKey>
  >({
    queryKey: getNhClothingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.clothing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhClothing<
  TData = Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.clothing.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhClothingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.clothing.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhClothingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhClothingClothingQueryKey(
  params: Parameters<typeof client.nh.clothing>[0],
  options: Parameters<ReturnType<typeof client.nh.clothing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/clothing/{clothing}', params, keyArgs] as const
}

export function getNhClothingClothingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nh.clothing>[0],
  options: Parameters<ReturnType<typeof client.nh.clothing>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhClothingClothingQueryKey>
  >({
    queryKey: getNhClothingClothingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .clothing(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhClothingClothing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nh.clothing>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhClothingClothingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.clothing>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNhClothingClothingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNhEventsQueryKey(options: Parameters<typeof client.nh.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/events', keyArgs] as const
}

export function getNhEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.events.get>>['error'], null>,
>(options: Parameters<typeof client.nh.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhEventsQueryKey>
  >({
    queryKey: getNhEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhEvents<
  TData = Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.events.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.events.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhEventsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhFishQueryKey(options: Parameters<typeof client.nh.fish.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fish', keyArgs] as const
}

export function getNhFishQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fish.get>>['error'], null>,
>(options: Parameters<typeof client.nh.fish.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhFishQueryKey>
  >({
    queryKey: getNhFishQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.fish.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFish<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fish.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fish.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhFishQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhFishFishQueryKey(
  params: Parameters<typeof client.nh.fish>[0],
  options: Parameters<ReturnType<typeof client.nh.fish>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fish/{fish}', params, keyArgs] as const
}

export function getNhFishFishQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.fish>[0],
  options: Parameters<ReturnType<typeof client.nh.fish>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhFishFishQueryKey>
  >({
    queryKey: getNhFishFishQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .fish(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFishFish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.fish>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhFishFishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fish>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhFishFishQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhFossilsAllQueryKey(options: Parameters<typeof client.nh.fossils.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/all', keyArgs] as const
}

export function getNhFossilsAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.all.get>>['error'], null>,
>(options: Parameters<typeof client.nh.fossils.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhFossilsAllQueryKey>
  >({
    queryKey: getNhFossilsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.fossils.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFossilsAll<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.all.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.all.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhFossilsAllQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhFossilsAllFossilQueryKey(
  params: Parameters<typeof client.nh.fossils.all>[0],
  options: Parameters<ReturnType<typeof client.nh.fossils.all>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/all/{fossil}', params, keyArgs] as const
}

export function getNhFossilsAllFossilQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nh.fossils.all>[0],
  options: Parameters<ReturnType<typeof client.nh.fossils.all>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhFossilsAllFossilQueryKey>
  >({
    queryKey: getNhFossilsAllFossilQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.fossils
        .all(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFossilsAllFossil<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nh.fossils.all>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsAllFossilQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fossils.all>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNhFossilsAllFossilQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNhFossilsGroupsQueryKey(
  options: Parameters<typeof client.nh.fossils.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/groups', keyArgs] as const
}

export function getNhFossilsGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>['error'], null>,
>(options: Parameters<typeof client.nh.fossils.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhFossilsGroupsQueryKey>
  >({
    queryKey: getNhFossilsGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.fossils.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFossilsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.groups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhFossilsGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhFossilsGroupsFossilGroupQueryKey(
  params: Parameters<typeof client.nh.fossils.groups>[0],
  options: Parameters<ReturnType<typeof client.nh.fossils.groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/groups/{fossil_group}', params, keyArgs] as const
}

export function getNhFossilsGroupsFossilGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nh.fossils.groups>[0],
  options: Parameters<ReturnType<typeof client.nh.fossils.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhFossilsGroupsFossilGroupQueryKey>
  >({
    queryKey: getNhFossilsGroupsFossilGroupQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.fossils
        .groups(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFossilsGroupsFossilGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nh.fossils.groups>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsGroupsFossilGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fossils.groups>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNhFossilsGroupsFossilGroupQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNhFossilsIndividualsQueryKey(
  options: Parameters<typeof client.nh.fossils.individuals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/individuals', keyArgs] as const
}

export function getNhFossilsIndividualsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>['error'], null>,
>(options: Parameters<typeof client.nh.fossils.individuals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhFossilsIndividualsQueryKey>
  >({
    queryKey: getNhFossilsIndividualsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.fossils.individuals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFossilsIndividuals<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsIndividualsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.individuals.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhFossilsIndividualsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhFossilsIndividualsFossilQueryKey(
  params: Parameters<typeof client.nh.fossils.individuals>[0],
  options: Parameters<ReturnType<typeof client.nh.fossils.individuals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/individuals/{fossil}', params, keyArgs] as const
}

export function getNhFossilsIndividualsFossilQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nh.fossils.individuals>[0],
  options: Parameters<ReturnType<typeof client.nh.fossils.individuals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhFossilsIndividualsFossilQueryKey>
  >({
    queryKey: getNhFossilsIndividualsFossilQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.fossils
        .individuals(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFossilsIndividualsFossil<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nh.fossils.individuals>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsIndividualsFossilQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fossils.individuals>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNhFossilsIndividualsFossilQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNhFurnitureQueryKey(options: Parameters<typeof client.nh.furniture.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/furniture', keyArgs] as const
}

export function getNhFurnitureQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.furniture.get>>['error'], null>,
>(options: Parameters<typeof client.nh.furniture.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhFurnitureQueryKey>
  >({
    queryKey: getNhFurnitureQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.furniture.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFurniture<
  TData = Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.furniture.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFurnitureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.furniture.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhFurnitureQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhFurnitureFurnitureQueryKey(
  params: Parameters<typeof client.nh.furniture>[0],
  options: Parameters<ReturnType<typeof client.nh.furniture>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/furniture/{furniture}', params, keyArgs] as const
}

export function getNhFurnitureFurnitureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nh.furniture>[0],
  options: Parameters<ReturnType<typeof client.nh.furniture>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhFurnitureFurnitureQueryKey>
  >({
    queryKey: getNhFurnitureFurnitureQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .furniture(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhFurnitureFurniture<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nh.furniture>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhFurnitureFurnitureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.furniture>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNhFurnitureFurnitureQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNhInteriorQueryKey(options: Parameters<typeof client.nh.interior.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/interior', keyArgs] as const
}

export function getNhInteriorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.interior.get>>['error'], null>,
>(options: Parameters<typeof client.nh.interior.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhInteriorQueryKey>
  >({
    queryKey: getNhInteriorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.interior.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhInterior<
  TData = Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.interior.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhInteriorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.interior.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhInteriorQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhInteriorItemQueryKey(
  params: Parameters<typeof client.nh.interior>[0],
  options: Parameters<ReturnType<typeof client.nh.interior>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/interior/{item}', params, keyArgs] as const
}

export function getNhInteriorItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nh.interior>[0],
  options: Parameters<ReturnType<typeof client.nh.interior>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhInteriorItemQueryKey>
  >({
    queryKey: getNhInteriorItemQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .interior(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhInteriorItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nh.interior>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhInteriorItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.interior>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhInteriorItemQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhItemsQueryKey(options: Parameters<typeof client.nh.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/items', keyArgs] as const
}

export function getNhItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.items.get>>['error'], null>,
>(options: Parameters<typeof client.nh.items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhItemsQueryKey>
  >({
    queryKey: getNhItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhItems<
  TData = Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.items.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.items.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhItemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhItemsItemQueryKey(
  params: Parameters<typeof client.nh.items>[0],
  options: Parameters<ReturnType<typeof client.nh.items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/items/{item}', params, keyArgs] as const
}

export function getNhItemsItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.items>[0],
  options: Parameters<ReturnType<typeof client.nh.items>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhItemsItemQueryKey>
  >({
    queryKey: getNhItemsItemQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .items(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhItemsItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.items>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhItemsItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.items>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhItemsItemQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhPhotosQueryKey(options: Parameters<typeof client.nh.photos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/photos', keyArgs] as const
}

export function getNhPhotosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.photos.get>>['error'], null>,
>(options: Parameters<typeof client.nh.photos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhPhotosQueryKey>
  >({
    queryKey: getNhPhotosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.photos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhPhotos<
  TData = Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.photos.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhPhotosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.photos.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhPhotosQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhPhotosItemQueryKey(
  params: Parameters<typeof client.nh.photos>[0],
  options: Parameters<ReturnType<typeof client.nh.photos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/photos/{item}', params, keyArgs] as const
}

export function getNhPhotosItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.photos>[0],
  options: Parameters<ReturnType<typeof client.nh.photos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhPhotosItemQueryKey>
  >({
    queryKey: getNhPhotosItemQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .photos(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhPhotosItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.photos>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhPhotosItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.photos>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhPhotosItemQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhRecipesQueryKey(options: Parameters<typeof client.nh.recipes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/recipes', keyArgs] as const
}

export function getNhRecipesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.recipes.get>>['error'], null>,
>(options: Parameters<typeof client.nh.recipes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhRecipesQueryKey>
  >({
    queryKey: getNhRecipesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.recipes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhRecipes<
  TData = Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.recipes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhRecipesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.recipes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhRecipesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhRecipesItemQueryKey(
  params: Parameters<typeof client.nh.recipes>[0],
  options: Parameters<ReturnType<typeof client.nh.recipes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/recipes/{item}', params, keyArgs] as const
}

export function getNhRecipesItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.recipes>[0],
  options: Parameters<ReturnType<typeof client.nh.recipes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhRecipesItemQueryKey>
  >({
    queryKey: getNhRecipesItemQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .recipes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhRecipesItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.recipes>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhRecipesItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.recipes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhRecipesItemQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhSeaQueryKey(options: Parameters<typeof client.nh.sea.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/sea', keyArgs] as const
}

export function getNhSeaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.sea.get>>['error'], null>,
>(options: Parameters<typeof client.nh.sea.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhSeaQueryKey>
  >({
    queryKey: getNhSeaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.sea.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhSea<
  TData = Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.sea.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhSeaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.sea.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhSeaQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhSeaSeaCreatureQueryKey(
  params: Parameters<typeof client.nh.sea>[0],
  options: Parameters<ReturnType<typeof client.nh.sea>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/sea/{sea_creature}', params, keyArgs] as const
}

export function getNhSeaSeaCreatureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.sea>[0],
  options: Parameters<ReturnType<typeof client.nh.sea>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhSeaSeaCreatureQueryKey>
  >({
    queryKey: getNhSeaSeaCreatureQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .sea(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhSeaSeaCreature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.sea>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhSeaSeaCreatureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.sea>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhSeaSeaCreatureQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getNhToolsQueryKey(options: Parameters<typeof client.nh.tools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/tools', keyArgs] as const
}

export function getNhToolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.tools.get>>['error'], null>,
>(options: Parameters<typeof client.nh.tools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNhToolsQueryKey>
  >({
    queryKey: getNhToolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh.tools.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNhTools<
  TData = Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.tools.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.tools.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhToolsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNhToolsToolQueryKey(
  params: Parameters<typeof client.nh.tools>[0],
  options: Parameters<ReturnType<typeof client.nh.tools>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/tools/{tool}', params, keyArgs] as const
}

export function getNhToolsToolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.tools>[0],
  options: Parameters<ReturnType<typeof client.nh.tools>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNhToolsToolQueryKey>
  >({
    queryKey: getNhToolsToolQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nh
        .tools(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNhToolsTool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nh.tools>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNhToolsToolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.tools>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNhToolsToolQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getVillagersQueryKey(options: Parameters<typeof client.villagers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['villagers', '/villagers', keyArgs] as const
}

export function getVillagersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.villagers.get>>['error'], null>,
>(options: Parameters<typeof client.villagers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVillagersQueryKey>
  >({
    queryKey: getVillagersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.villagers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectVillagers<
  TData = Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.villagers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVillagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.villagers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVillagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
