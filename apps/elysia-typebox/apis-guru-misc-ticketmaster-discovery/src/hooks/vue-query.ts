import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getDiscoveryKey() {
  return ['discovery'] as const
}

export function getDiscoveryV2AttractionsQueryKey(
  options?: Parameters<typeof client.discovery.v2.attractions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/attractions', keyArgs] as const
}

export function getDiscoveryV2AttractionsQueryOptions(
  options?: Parameters<typeof client.discovery.v2.attractions.get>[0],
) {
  return {
    queryKey: getDiscoveryV2AttractionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.attractions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2Attractions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2AttractionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.attractions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoveryV2AttractionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.attractions.get({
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

export function getDiscoveryV2AttractionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.attractions>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.attractions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/attractions/{id}', toValue(params), keyArgs] as const
}

export function getDiscoveryV2AttractionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.attractions>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.attractions>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2AttractionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2
        .attractions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2AttractionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.attractions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2AttractionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.attractions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDiscoveryV2AttractionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2
          .attractions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsQueryKey(
  options?: Parameters<typeof client.discovery.v2.classifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/classifications', keyArgs] as const
}

export function getDiscoveryV2ClassificationsQueryOptions(
  options?: Parameters<typeof client.discovery.v2.classifications.get>[0],
) {
  return {
    queryKey: getDiscoveryV2ClassificationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.classifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2Classifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2ClassificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoveryV2ClassificationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.classifications.get({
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

export function getDiscoveryV2ClassificationsGenresIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.genres>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'discovery',
    '/discovery/v2/classifications/genres/{id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDiscoveryV2ClassificationsGenresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.genres>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2ClassificationsGenresIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.classifications
        .genres(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2ClassificationsGenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.genres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2ClassificationsGenresIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDiscoveryV2ClassificationsGenresIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.classifications
          .genres(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsSegmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'discovery',
    '/discovery/v2/classifications/segments/{id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDiscoveryV2ClassificationsSegmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2ClassificationsSegmentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.classifications
        .segments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2ClassificationsSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.segments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2ClassificationsSegmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDiscoveryV2ClassificationsSegmentsIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.classifications
          .segments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsSubgenresIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.subgenres>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'discovery',
    '/discovery/v2/classifications/subgenres/{id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDiscoveryV2ClassificationsSubgenresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.subgenres>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2ClassificationsSubgenresIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.classifications
        .subgenres(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2ClassificationsSubgenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications.subgenres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2ClassificationsSubgenresIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDiscoveryV2ClassificationsSubgenresIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.classifications
          .subgenres(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/classifications/{id}', toValue(params), keyArgs] as const
}

export function getDiscoveryV2ClassificationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2ClassificationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2
        .classifications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2ClassificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.classifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2ClassificationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDiscoveryV2ClassificationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2
          .classifications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoveryV2EventsQueryKey(
  options?: Parameters<typeof client.discovery.v2.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/events', keyArgs] as const
}

export function getDiscoveryV2EventsQueryOptions(
  options?: Parameters<typeof client.discovery.v2.events.get>[0],
) {
  return {
    queryKey: getDiscoveryV2EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2Events<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoveryV2EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.events.get({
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

export function getDiscoveryV2EventsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.events>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/events/{id}', toValue(params), keyArgs] as const
}

export function getDiscoveryV2EventsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.events>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2EventsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2EventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2EventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDiscoveryV2EventsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoveryV2EventsIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.events>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/events/{id}/images', toValue(params), keyArgs] as const
}

export function getDiscoveryV2EventsIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.events>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2EventsIdImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2
        .events(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2EventsIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2EventsIdImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.events>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDiscoveryV2EventsIdImagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2
          .events(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoveryV2SuggestQueryKey(
  options?: Parameters<typeof client.discovery.v2.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/suggest', keyArgs] as const
}

export function getDiscoveryV2SuggestQueryOptions(
  options?: Parameters<typeof client.discovery.v2.suggest.get>[0],
) {
  return {
    queryKey: getDiscoveryV2SuggestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.suggest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2Suggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2SuggestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoveryV2SuggestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.suggest.get({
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

export function getDiscoveryV2VenuesQueryKey(
  options?: Parameters<typeof client.discovery.v2.venues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/venues', keyArgs] as const
}

export function getDiscoveryV2VenuesQueryOptions(
  options?: Parameters<typeof client.discovery.v2.venues.get>[0],
) {
  return {
    queryKey: getDiscoveryV2VenuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2.venues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2Venues<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2VenuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoveryV2VenuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2.venues.get({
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

export function getDiscoveryV2VenuesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.venues>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.venues>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/venues/{id}', toValue(params), keyArgs] as const
}

export function getDiscoveryV2VenuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.venues>[0]>,
  options?: Parameters<ReturnType<typeof client.discovery.v2.venues>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoveryV2VenuesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discovery.v2
        .venues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoveryV2VenuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.discovery.v2.venues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoveryV2VenuesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.venues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDiscoveryV2VenuesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discovery.v2
          .venues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
