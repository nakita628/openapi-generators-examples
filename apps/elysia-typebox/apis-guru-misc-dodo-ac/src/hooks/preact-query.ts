import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useNhArt<
  TData = Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.art.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhArtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.art.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhArtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhArt<
  TData = Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.art.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.art.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhArtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.art.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhArtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhArtArtwork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.art>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhArtArtworkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhArtArtwork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.art>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.art>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhArtArtworkQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhBugs<
  TData = Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.bugs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhBugsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.bugs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhBugsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhBugs<
  TData = Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.bugs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.bugs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhBugsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.bugs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhBugsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhBugsBug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.bugs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhBugsBugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhBugsBug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.bugs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.bugs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhBugsBugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhClothing<
  TData = Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.clothing.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhClothingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.clothing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhClothingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhClothing<
  TData = Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.clothing.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.clothing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhClothingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.clothing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhClothingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.nh.clothing>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhClothingClothingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhClothingClothing<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhClothingClothingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhEvents<
  TData = Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhEvents<
  TData = Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhFish<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fish.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fish.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhFishQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhFish<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fish.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fish.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fish.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhFishQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhFishFish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.fish>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhFishFishQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhFishFish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.fish>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.fish>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhFishFishQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhFossilsAll<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhFossilsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhFossilsAll<
  TData = Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fossils.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhFossilsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.nh.fossils.all>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhFossilsAllFossilQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhFossilsAllFossil<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhFossilsAllFossilQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhFossilsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhFossilsGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhFossilsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.fossils.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFossilsGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.fossils.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhFossilsGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.nh.fossils.groups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNhFossilsGroupsFossilGroupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNhFossilsGroupsFossilGroup<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNhFossilsGroupsFossilGroupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function useNhFossilsIndividuals<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhFossilsIndividualsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhFossilsIndividuals<
  TData = Extract<
    Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.fossils.individuals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhFossilsIndividualsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.nh.fossils.individuals>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNhFossilsIndividualsFossilQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNhFossilsIndividualsFossil<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNhFossilsIndividualsFossilQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useNhFurniture<
  TData = Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.furniture.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFurnitureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.furniture.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhFurnitureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhFurniture<
  TData = Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.furniture.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.furniture.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhFurnitureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.furniture.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhFurnitureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.nh.furniture>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNhFurnitureFurnitureQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNhFurnitureFurniture<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNhFurnitureFurnitureQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useNhInterior<
  TData = Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.interior.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhInteriorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.interior.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhInteriorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhInterior<
  TData = Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.interior.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.interior.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhInteriorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.interior.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhInteriorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.nh.interior>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhInteriorItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhInteriorItem<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhInteriorItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhItems<
  TData = Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhItems<
  TData = Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.items.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhItemsItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.items>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhItemsItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhItemsItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.items>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhItemsItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhPhotos<
  TData = Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.photos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhPhotosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.photos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhPhotosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhPhotos<
  TData = Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.photos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.photos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhPhotosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.photos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhPhotosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhPhotosItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.photos>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhPhotosItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhPhotosItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.photos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.photos>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhPhotosItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhRecipes<
  TData = Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.recipes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhRecipesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.recipes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhRecipesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhRecipes<
  TData = Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.recipes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.recipes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhRecipesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.recipes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhRecipesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhRecipesItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.recipes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhRecipesItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhRecipesItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.recipes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.recipes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhRecipesItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhSea<
  TData = Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.sea.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhSeaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.sea.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhSeaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhSea<
  TData = Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.sea.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.sea.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhSeaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.sea.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhSeaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhSeaSeaCreature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.sea>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhSeaSeaCreatureQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhSeaSeaCreature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.sea>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.sea>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhSeaSeaCreatureQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhTools<
  TData = Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.tools.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhTools<
  TData = Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nh.tools.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nh.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNhToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nh.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useNhToolsTool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.tools>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNhToolsToolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNhToolsTool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nh.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nh.tools>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNhToolsToolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useVillagers<
  TData = Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.villagers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVillagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.villagers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVillagersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVillagers<
  TData = Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.villagers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.villagers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVillagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.villagers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVillagersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
