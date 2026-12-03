import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getNhArtQueryOptions(options: Parameters<typeof client.nh.art.get>[0]) {
  return {
    queryKey: getNhArtQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.art.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhArt<
  TData = Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.art.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
          ReturnType<typeof getNhArtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.art.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhArtQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.art.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhArtArtworkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.art>[0]>,
  options: Parameters<ReturnType<typeof client.nh.art>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/art/{artwork}', toValue(params), keyArgs] as const
}

export function getNhArtArtworkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.art>[0]>,
  options: Parameters<ReturnType<typeof client.nh.art>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhArtArtworkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .art(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhArtArtwork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.art>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhArtArtworkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.art>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhArtArtworkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .art(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhBugsQueryKey(options: Parameters<typeof client.nh.bugs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/bugs', keyArgs] as const
}

export function getNhBugsQueryOptions(options: Parameters<typeof client.nh.bugs.get>[0]) {
  return {
    queryKey: getNhBugsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.bugs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhBugs<
  TData = Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.bugs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
          ReturnType<typeof getNhBugsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.bugs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhBugsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.bugs.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhBugsBugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.bugs>[0]>,
  options: Parameters<ReturnType<typeof client.nh.bugs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/bugs/{bug}', toValue(params), keyArgs] as const
}

export function getNhBugsBugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.bugs>[0]>,
  options: Parameters<ReturnType<typeof client.nh.bugs>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhBugsBugQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .bugs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhBugsBug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.bugs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhBugsBugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.bugs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhBugsBugQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .bugs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhClothingQueryKey(options: Parameters<typeof client.nh.clothing.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/clothing', keyArgs] as const
}

export function getNhClothingQueryOptions(options: Parameters<typeof client.nh.clothing.get>[0]) {
  return {
    queryKey: getNhClothingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.clothing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhClothing<
  TData = Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.clothing.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
          ReturnType<typeof getNhClothingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.clothing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhClothingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.clothing.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhClothingClothingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.clothing>[0]>,
  options: Parameters<ReturnType<typeof client.nh.clothing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/clothing/{clothing}', toValue(params), keyArgs] as const
}

export function getNhClothingClothingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.clothing>[0]>,
  options: Parameters<ReturnType<typeof client.nh.clothing>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhClothingClothingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .clothing(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhClothingClothing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.clothing>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.clothing>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhClothingClothingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.clothing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhClothingClothingQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .clothing(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhEventsQueryKey(options: Parameters<typeof client.nh.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/events', keyArgs] as const
}

export function getNhEventsQueryOptions(options: Parameters<typeof client.nh.events.get>[0]) {
  return {
    queryKey: getNhEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhEvents<
  TData = Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
          ReturnType<typeof getNhEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.events.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFishQueryKey(options: Parameters<typeof client.nh.fish.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fish', keyArgs] as const
}

export function getNhFishQueryOptions(options: Parameters<typeof client.nh.fish.get>[0]) {
  return {
    queryKey: getNhFishQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.fish.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhFish<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fish.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
          ReturnType<typeof getNhFishQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fish.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhFishQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.fish.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFishFishQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fish>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fish>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fish/{fish}', toValue(params), keyArgs] as const
}

export function getNhFishFishQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fish>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fish>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhFishFishQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .fish(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhFishFish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fish>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhFishFishQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fish>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhFishFishQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .fish(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFossilsAllQueryKey(options: Parameters<typeof client.nh.fossils.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/all', keyArgs] as const
}

export function getNhFossilsAllQueryOptions(
  options: Parameters<typeof client.nh.fossils.all.get>[0],
) {
  return {
    queryKey: getNhFossilsAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.fossils.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhFossilsAll<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
          ReturnType<typeof getNhFossilsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhFossilsAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.fossils.all.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFossilsAllFossilQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.all>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fossils.all>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/all/{fossil}', toValue(params), keyArgs] as const
}

export function getNhFossilsAllFossilQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.all>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fossils.all>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhFossilsAllFossilQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.fossils
        .all(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhFossilsAllFossil<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.all>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fossils.all>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhFossilsAllFossilQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fossils.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhFossilsAllFossilQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.fossils
          .all(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFossilsGroupsQueryKey(
  options: Parameters<typeof client.nh.fossils.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/groups', keyArgs] as const
}

export function getNhFossilsGroupsQueryOptions(
  options: Parameters<typeof client.nh.fossils.groups.get>[0],
) {
  return {
    queryKey: getNhFossilsGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.fossils.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhFossilsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.nh.fossils.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.nh.fossils.groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhFossilsGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhFossilsGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.fossils.groups.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFossilsGroupsFossilGroupQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.groups>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fossils.groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/groups/{fossil_group}', toValue(params), keyArgs] as const
}

export function getNhFossilsGroupsFossilGroupQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.groups>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fossils.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhFossilsGroupsFossilGroupQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.fossils
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhFossilsGroupsFossilGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.groups>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fossils.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhFossilsGroupsFossilGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fossils.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhFossilsGroupsFossilGroupQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.fossils
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFossilsIndividualsQueryKey(
  options: Parameters<typeof client.nh.fossils.individuals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/individuals', keyArgs] as const
}

export function getNhFossilsIndividualsQueryOptions(
  options: Parameters<typeof client.nh.fossils.individuals.get>[0],
) {
  return {
    queryKey: getNhFossilsIndividualsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.fossils.individuals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhFossilsIndividuals<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhFossilsIndividualsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.individuals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhFossilsIndividualsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.fossils.individuals.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFossilsIndividualsFossilQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.individuals>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fossils.individuals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/fossils/individuals/{fossil}', toValue(params), keyArgs] as const
}

export function getNhFossilsIndividualsFossilQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.individuals>[0]>,
  options: Parameters<ReturnType<typeof client.nh.fossils.individuals>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhFossilsIndividualsFossilQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.fossils
        .individuals(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhFossilsIndividualsFossil<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.fossils.individuals>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.fossils.individuals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhFossilsIndividualsFossilQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.fossils.individuals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhFossilsIndividualsFossilQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.fossils
          .individuals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFurnitureQueryKey(options: Parameters<typeof client.nh.furniture.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/furniture', keyArgs] as const
}

export function getNhFurnitureQueryOptions(options: Parameters<typeof client.nh.furniture.get>[0]) {
  return {
    queryKey: getNhFurnitureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.furniture.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhFurniture<
  TData = Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.furniture.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
          ReturnType<typeof getNhFurnitureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.furniture.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhFurnitureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.furniture.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhFurnitureFurnitureQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.furniture>[0]>,
  options: Parameters<ReturnType<typeof client.nh.furniture>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/furniture/{furniture}', toValue(params), keyArgs] as const
}

export function getNhFurnitureFurnitureQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.furniture>[0]>,
  options: Parameters<ReturnType<typeof client.nh.furniture>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhFurnitureFurnitureQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .furniture(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhFurnitureFurniture<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.furniture>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.furniture>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhFurnitureFurnitureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.furniture>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhFurnitureFurnitureQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .furniture(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhInteriorQueryKey(options: Parameters<typeof client.nh.interior.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/interior', keyArgs] as const
}

export function getNhInteriorQueryOptions(options: Parameters<typeof client.nh.interior.get>[0]) {
  return {
    queryKey: getNhInteriorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.interior.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhInterior<
  TData = Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.interior.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
          ReturnType<typeof getNhInteriorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.interior.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhInteriorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.interior.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhInteriorItemQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.interior>[0]>,
  options: Parameters<ReturnType<typeof client.nh.interior>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/interior/{item}', toValue(params), keyArgs] as const
}

export function getNhInteriorItemQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.interior>[0]>,
  options: Parameters<ReturnType<typeof client.nh.interior>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhInteriorItemQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .interior(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhInteriorItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.interior>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.interior>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhInteriorItemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.interior>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhInteriorItemQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .interior(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhItemsQueryKey(options: Parameters<typeof client.nh.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/items', keyArgs] as const
}

export function getNhItemsQueryOptions(options: Parameters<typeof client.nh.items.get>[0]) {
  return {
    queryKey: getNhItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.items.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhItems<
  TData = Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
          ReturnType<typeof getNhItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.items.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhItemsItemQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.items>[0]>,
  options: Parameters<ReturnType<typeof client.nh.items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/items/{item}', toValue(params), keyArgs] as const
}

export function getNhItemsItemQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.items>[0]>,
  options: Parameters<ReturnType<typeof client.nh.items>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhItemsItemQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .items(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhItemsItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.items>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhItemsItemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhItemsItemQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .items(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhPhotosQueryKey(options: Parameters<typeof client.nh.photos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/photos', keyArgs] as const
}

export function getNhPhotosQueryOptions(options: Parameters<typeof client.nh.photos.get>[0]) {
  return {
    queryKey: getNhPhotosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.photos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhPhotos<
  TData = Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.photos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
          ReturnType<typeof getNhPhotosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.photos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhPhotosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.photos.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhPhotosItemQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.photos>[0]>,
  options: Parameters<ReturnType<typeof client.nh.photos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/photos/{item}', toValue(params), keyArgs] as const
}

export function getNhPhotosItemQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.photos>[0]>,
  options: Parameters<ReturnType<typeof client.nh.photos>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhPhotosItemQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .photos(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhPhotosItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.photos>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhPhotosItemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.photos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhPhotosItemQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .photos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhRecipesQueryKey(options: Parameters<typeof client.nh.recipes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/recipes', keyArgs] as const
}

export function getNhRecipesQueryOptions(options: Parameters<typeof client.nh.recipes.get>[0]) {
  return {
    queryKey: getNhRecipesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.recipes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhRecipes<
  TData = Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.recipes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
          ReturnType<typeof getNhRecipesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.recipes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhRecipesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.recipes.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhRecipesItemQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.recipes>[0]>,
  options: Parameters<ReturnType<typeof client.nh.recipes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/recipes/{item}', toValue(params), keyArgs] as const
}

export function getNhRecipesItemQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.recipes>[0]>,
  options: Parameters<ReturnType<typeof client.nh.recipes>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhRecipesItemQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .recipes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhRecipesItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.recipes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhRecipesItemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.recipes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhRecipesItemQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .recipes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhSeaQueryKey(options: Parameters<typeof client.nh.sea.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/sea', keyArgs] as const
}

export function getNhSeaQueryOptions(options: Parameters<typeof client.nh.sea.get>[0]) {
  return {
    queryKey: getNhSeaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.sea.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhSea<
  TData = Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.sea.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
          ReturnType<typeof getNhSeaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.sea.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhSeaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.sea.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhSeaSeaCreatureQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.sea>[0]>,
  options: Parameters<ReturnType<typeof client.nh.sea>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/sea/{sea_creature}', toValue(params), keyArgs] as const
}

export function getNhSeaSeaCreatureQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.sea>[0]>,
  options: Parameters<ReturnType<typeof client.nh.sea>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhSeaSeaCreatureQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .sea(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhSeaSeaCreature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.sea>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhSeaSeaCreatureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.sea>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhSeaSeaCreatureQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .sea(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhToolsQueryKey(options: Parameters<typeof client.nh.tools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/tools', keyArgs] as const
}

export function getNhToolsQueryOptions(options: Parameters<typeof client.nh.tools.get>[0]) {
  return {
    queryKey: getNhToolsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh.tools.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNhTools<
  TData = Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.tools.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
          ReturnType<typeof getNhToolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNhToolsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh.tools.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNhToolsToolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.tools>[0]>,
  options: Parameters<ReturnType<typeof client.nh.tools>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nh', '/nh/tools/{tool}', toValue(params), keyArgs] as const
}

export function getNhToolsToolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.tools>[0]>,
  options: Parameters<ReturnType<typeof client.nh.tools>['get']>[0],
) {
  return {
    queryKey: computed(() => getNhToolsToolQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nh
        .tools(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNhToolsTool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nh.tools>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNhToolsToolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.nh.tools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNhToolsToolQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nh
          .tools(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVillagersQueryKey(options: Parameters<typeof client.villagers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['villagers', '/villagers', keyArgs] as const
}

export function getVillagersQueryOptions(options: Parameters<typeof client.villagers.get>[0]) {
  return {
    queryKey: getVillagersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.villagers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVillagers<
  TData = Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.villagers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
          ReturnType<typeof getVillagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.villagers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVillagersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.villagers.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
