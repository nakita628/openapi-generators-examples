import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getAnimalKey() {
  return ['animal'] as const
}

export function getAstronomicalObjectKey() {
  return ['astronomicalObject'] as const
}

export function getBookKey() {
  return ['book'] as const
}

export function getBookCollectionKey() {
  return ['bookCollection'] as const
}

export function getBookSeriesKey() {
  return ['bookSeries'] as const
}

export function getCharacterKey() {
  return ['character'] as const
}

export function getComicCollectionKey() {
  return ['comicCollection'] as const
}

export function getComicSeriesKey() {
  return ['comicSeries'] as const
}

export function getComicStripKey() {
  return ['comicStrip'] as const
}

export function getComicsKey() {
  return ['comics'] as const
}

export function getCompanyKey() {
  return ['company'] as const
}

export function getConflictKey() {
  return ['conflict'] as const
}

export function getElementKey() {
  return ['element'] as const
}

export function getEpisodeKey() {
  return ['episode'] as const
}

export function getFoodKey() {
  return ['food'] as const
}

export function getLiteratureKey() {
  return ['literature'] as const
}

export function getLocationKey() {
  return ['location'] as const
}

export function getMagazineKey() {
  return ['magazine'] as const
}

export function getMagazineSeriesKey() {
  return ['magazineSeries'] as const
}

export function getMaterialKey() {
  return ['material'] as const
}

export function getMedicalConditionKey() {
  return ['medicalCondition'] as const
}

export function getMovieKey() {
  return ['movie'] as const
}

export function getOccupationKey() {
  return ['occupation'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getPerformerKey() {
  return ['performer'] as const
}

export function getSeasonKey() {
  return ['season'] as const
}

export function getSeriesKey() {
  return ['series'] as const
}

export function getSoundtrackKey() {
  return ['soundtrack'] as const
}

export function getSpacecraftKey() {
  return ['spacecraft'] as const
}

export function getSpacecraftClassKey() {
  return ['spacecraftClass'] as const
}

export function getSpeciesKey() {
  return ['species'] as const
}

export function getStaffKey() {
  return ['staff'] as const
}

export function getTechnologyKey() {
  return ['technology'] as const
}

export function getTitleKey() {
  return ['title'] as const
}

export function getTradingCardKey() {
  return ['tradingCard'] as const
}

export function getTradingCardDeckKey() {
  return ['tradingCardDeck'] as const
}

export function getTradingCardSetKey() {
  return ['tradingCardSet'] as const
}

export function getVideoGameKey() {
  return ['videoGame'] as const
}

export function getVideoReleaseKey() {
  return ['videoRelease'] as const
}

export function getWeaponKey() {
  return ['weapon'] as const
}

export function getAnimalQueryKey(options: Parameters<typeof client.animal.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['animal', '/animal', keyArgs] as const
}

export function getAnimalQueryOptions(options: Parameters<typeof client.animal.get>[0]) {
  return {
    queryKey: getAnimalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.animal.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnimal<
  TData = Extract<Awaited<ReturnType<typeof client.animal.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.animal.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.animal.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.animal.get>>, { error: null }>['data'],
          ReturnType<typeof getAnimalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.animal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnimalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.animal.get({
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

export function getAnimalSearchQueryKey(options?: Parameters<typeof client.animal.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['animal', '/animal/search', keyArgs] as const
}

export function getAnimalSearchQueryOptions(
  options?: Parameters<typeof client.animal.search.get>[0],
) {
  return {
    queryKey: getAnimalSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.animal.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnimalSearch<
  TData = Extract<Awaited<ReturnType<typeof client.animal.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.animal.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.animal.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.animal.search.get>>, { error: null }>['data'],
          ReturnType<typeof getAnimalSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.animal.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnimalSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.animal.search.get({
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

export function getPostAnimalSearchMutationKey() {
  return ['animal', '/animal/search', 'POST'] as const
}

export function getPostAnimalSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.animal.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.animal.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.animal.search.post>[0]
      options?: Parameters<typeof client.animal.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnimalSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.animal.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnimalSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.animal.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.animal.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.animal.search.post>[0]
            options?: Parameters<typeof client.animal.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnimalSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAstronomicalObjectQueryKey(
  options: Parameters<typeof client.astronomicalObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['astronomicalObject', '/astronomicalObject', keyArgs] as const
}

export function getAstronomicalObjectQueryOptions(
  options: Parameters<typeof client.astronomicalObject.get>[0],
) {
  return {
    queryKey: getAstronomicalObjectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.astronomicalObject.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAstronomicalObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.astronomicalObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.astronomicalObject.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.astronomicalObject.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.astronomicalObject.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAstronomicalObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.astronomicalObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAstronomicalObjectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.astronomicalObject.get({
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

export function getAstronomicalObjectSearchQueryKey(
  options?: Parameters<typeof client.astronomicalObject.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['astronomicalObject', '/astronomicalObject/search', keyArgs] as const
}

export function getAstronomicalObjectSearchQueryOptions(
  options?: Parameters<typeof client.astronomicalObject.search.get>[0],
) {
  return {
    queryKey: getAstronomicalObjectSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.astronomicalObject.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAstronomicalObjectSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.astronomicalObject.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.astronomicalObject.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.astronomicalObject.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.astronomicalObject.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAstronomicalObjectSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.astronomicalObject.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAstronomicalObjectSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.astronomicalObject.search.get({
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

export function getPostAstronomicalObjectSearchMutationKey() {
  return ['astronomicalObject', '/astronomicalObject/search', 'POST'] as const
}

export function getPostAstronomicalObjectSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.astronomicalObject.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.astronomicalObject.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.astronomicalObject.search.post>[0]
      options?: Parameters<typeof client.astronomicalObject.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAstronomicalObjectSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.astronomicalObject.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAstronomicalObjectSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.astronomicalObject.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.astronomicalObject.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.astronomicalObject.search.post>[0]
            options?: Parameters<typeof client.astronomicalObject.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAstronomicalObjectSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookQueryKey(options: Parameters<typeof client.book.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['book', '/book', keyArgs] as const
}

export function getBookQueryOptions(options: Parameters<typeof client.book.get>[0]) {
  return {
    queryKey: getBookQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.book.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBook<
  TData = Extract<Awaited<ReturnType<typeof client.book.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.book.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.book.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.book.get>>, { error: null }>['data'],
          ReturnType<typeof getBookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.book.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.book.get({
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

export function getBookSearchQueryKey(options?: Parameters<typeof client.book.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['book', '/book/search', keyArgs] as const
}

export function getBookSearchQueryOptions(options?: Parameters<typeof client.book.search.get>[0]) {
  return {
    queryKey: getBookSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.book.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookSearch<
  TData = Extract<Awaited<ReturnType<typeof client.book.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.book.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.book.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.book.search.get>>, { error: null }>['data'],
          ReturnType<typeof getBookSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.book.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.book.search.get({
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

export function getPostBookSearchMutationKey() {
  return ['book', '/book/search', 'POST'] as const
}

export function getPostBookSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.book.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.book.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.book.search.post>[0]
      options?: Parameters<typeof client.book.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.book.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.book.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.book.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.book.search.post>[0]
            options?: Parameters<typeof client.book.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookCollectionQueryKey(
  options: Parameters<typeof client.bookCollection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookCollection', '/bookCollection', keyArgs] as const
}

export function getBookCollectionQueryOptions(
  options: Parameters<typeof client.bookCollection.get>[0],
) {
  return {
    queryKey: getBookCollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookCollection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookCollection<
  TData = Extract<Awaited<ReturnType<typeof client.bookCollection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookCollection.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bookCollection.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bookCollection.get>>, { error: null }>['data'],
          ReturnType<typeof getBookCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bookCollection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookCollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookCollection.get({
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

export function getBookCollectionSearchQueryKey(
  options?: Parameters<typeof client.bookCollection.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookCollection', '/bookCollection/search', keyArgs] as const
}

export function getBookCollectionSearchQueryOptions(
  options?: Parameters<typeof client.bookCollection.search.get>[0],
) {
  return {
    queryKey: getBookCollectionSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookCollection.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookCollectionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.bookCollection.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookCollection.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bookCollection.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bookCollection.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookCollectionSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookCollection.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookCollectionSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookCollection.search.get({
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

export function getPostBookCollectionSearchMutationKey() {
  return ['bookCollection', '/bookCollection/search', 'POST'] as const
}

export function getPostBookCollectionSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bookCollection.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bookCollection.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bookCollection.search.post>[0]
      options?: Parameters<typeof client.bookCollection.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookCollectionSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookCollection.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookCollectionSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.bookCollection.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bookCollection.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bookCollection.search.post>[0]
            options?: Parameters<typeof client.bookCollection.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookCollectionSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookSeriesQueryKey(options: Parameters<typeof client.bookSeries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookSeries', '/bookSeries', keyArgs] as const
}

export function getBookSeriesQueryOptions(options: Parameters<typeof client.bookSeries.get>[0]) {
  return {
    queryKey: getBookSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookSeries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookSeries<
  TData = Extract<Awaited<ReturnType<typeof client.bookSeries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookSeries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bookSeries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bookSeries.get>>, { error: null }>['data'],
          ReturnType<typeof getBookSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bookSeries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookSeries.get({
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

export function getBookSeriesSearchQueryKey(
  options?: Parameters<typeof client.bookSeries.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookSeries', '/bookSeries/search', keyArgs] as const
}

export function getBookSeriesSearchQueryOptions(
  options?: Parameters<typeof client.bookSeries.search.get>[0],
) {
  return {
    queryKey: getBookSeriesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookSeries.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookSeriesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.bookSeries.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookSeries.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bookSeries.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bookSeries.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookSeriesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookSeries.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookSeriesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookSeries.search.get({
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

export function getPostBookSeriesSearchMutationKey() {
  return ['bookSeries', '/bookSeries/search', 'POST'] as const
}

export function getPostBookSeriesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bookSeries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bookSeries.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bookSeries.search.post>[0]
      options?: Parameters<typeof client.bookSeries.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookSeriesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookSeries.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookSeriesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.bookSeries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bookSeries.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bookSeries.search.post>[0]
            options?: Parameters<typeof client.bookSeries.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBookSeriesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCharacterQueryKey(options: Parameters<typeof client.character.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['character', '/character', keyArgs] as const
}

export function getCharacterQueryOptions(options: Parameters<typeof client.character.get>[0]) {
  return {
    queryKey: getCharacterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.character.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCharacter<
  TData = Extract<Awaited<ReturnType<typeof client.character.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.character.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.character.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.character.get>>, { error: null }>['data'],
          ReturnType<typeof getCharacterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.character.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCharacterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.character.get({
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

export function getCharacterSearchQueryKey(
  options?: Parameters<typeof client.character.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['character', '/character/search', keyArgs] as const
}

export function getCharacterSearchQueryOptions(
  options?: Parameters<typeof client.character.search.get>[0],
) {
  return {
    queryKey: getCharacterSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.character.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCharacterSearch<
  TData = Extract<Awaited<ReturnType<typeof client.character.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.character.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.character.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.character.search.get>>, { error: null }>['data'],
          ReturnType<typeof getCharacterSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.character.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCharacterSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.character.search.get({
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

export function getPostCharacterSearchMutationKey() {
  return ['character', '/character/search', 'POST'] as const
}

export function getPostCharacterSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.character.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.character.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.character.search.post>[0]
      options?: Parameters<typeof client.character.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCharacterSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.character.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCharacterSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.character.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.character.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.character.search.post>[0]
            options?: Parameters<typeof client.character.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCharacterSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getComicsQueryKey(options: Parameters<typeof client.comics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comics', '/comics', keyArgs] as const
}

export function getComicsQueryOptions(options: Parameters<typeof client.comics.get>[0]) {
  return {
    queryKey: getComicsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComics<
  TData = Extract<Awaited<ReturnType<typeof client.comics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.comics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.comics.get>>, { error: null }>['data'],
          ReturnType<typeof getComicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comics.get({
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

export function getComicsSearchQueryKey(options?: Parameters<typeof client.comics.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comics', '/comics/search', keyArgs] as const
}

export function getComicsSearchQueryOptions(
  options?: Parameters<typeof client.comics.search.get>[0],
) {
  return {
    queryKey: getComicsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comics.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.comics.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comics.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.comics.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.comics.search.get>>, { error: null }>['data'],
          ReturnType<typeof getComicsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comics.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comics.search.get({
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

export function getPostComicsSearchMutationKey() {
  return ['comics', '/comics/search', 'POST'] as const
}

export function getPostComicsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comics.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comics.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comics.search.post>[0]
      options?: Parameters<typeof client.comics.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostComicsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comics.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostComicsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.comics.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.comics.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.comics.search.post>[0]
            options?: Parameters<typeof client.comics.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostComicsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getComicCollectionQueryKey(
  options: Parameters<typeof client.comicCollection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comicCollection', '/comicCollection', keyArgs] as const
}

export function getComicCollectionQueryOptions(
  options: Parameters<typeof client.comicCollection.get>[0],
) {
  return {
    queryKey: getComicCollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comicCollection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicCollection<
  TData = Extract<Awaited<ReturnType<typeof client.comicCollection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comicCollection.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.comicCollection.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.comicCollection.get>>, { error: null }>['data'],
          ReturnType<typeof getComicCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comicCollection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicCollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comicCollection.get({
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

export function getComicCollectionSearchQueryKey(
  options?: Parameters<typeof client.comicCollection.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comicCollection', '/comicCollection/search', keyArgs] as const
}

export function getComicCollectionSearchQueryOptions(
  options?: Parameters<typeof client.comicCollection.search.get>[0],
) {
  return {
    queryKey: getComicCollectionSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comicCollection.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicCollectionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.comicCollection.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comicCollection.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.comicCollection.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.comicCollection.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComicCollectionSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comicCollection.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicCollectionSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comicCollection.search.get({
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

export function getPostComicCollectionSearchMutationKey() {
  return ['comicCollection', '/comicCollection/search', 'POST'] as const
}

export function getPostComicCollectionSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comicCollection.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.comicCollection.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.comicCollection.search.post>[0]
      options?: Parameters<typeof client.comicCollection.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostComicCollectionSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comicCollection.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostComicCollectionSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.comicCollection.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.comicCollection.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.comicCollection.search.post>[0]
            options?: Parameters<typeof client.comicCollection.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostComicCollectionSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getComicSeriesQueryKey(options: Parameters<typeof client.comicSeries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comicSeries', '/comicSeries', keyArgs] as const
}

export function getComicSeriesQueryOptions(options: Parameters<typeof client.comicSeries.get>[0]) {
  return {
    queryKey: getComicSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comicSeries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicSeries<
  TData = Extract<Awaited<ReturnType<typeof client.comicSeries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comicSeries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.comicSeries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.comicSeries.get>>, { error: null }>['data'],
          ReturnType<typeof getComicSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comicSeries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comicSeries.get({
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

export function getComicSeriesSearchQueryKey(
  options?: Parameters<typeof client.comicSeries.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comicSeries', '/comicSeries/search', keyArgs] as const
}

export function getComicSeriesSearchQueryOptions(
  options?: Parameters<typeof client.comicSeries.search.get>[0],
) {
  return {
    queryKey: getComicSeriesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comicSeries.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicSeriesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.comicSeries.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comicSeries.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.comicSeries.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.comicSeries.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComicSeriesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comicSeries.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicSeriesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comicSeries.search.get({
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

export function getPostComicSeriesSearchMutationKey() {
  return ['comicSeries', '/comicSeries/search', 'POST'] as const
}

export function getPostComicSeriesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comicSeries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comicSeries.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comicSeries.search.post>[0]
      options?: Parameters<typeof client.comicSeries.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostComicSeriesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comicSeries.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostComicSeriesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.comicSeries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.comicSeries.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.comicSeries.search.post>[0]
            options?: Parameters<typeof client.comicSeries.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostComicSeriesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getComicStripQueryKey(options: Parameters<typeof client.comicStrip.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comicStrip', '/comicStrip', keyArgs] as const
}

export function getComicStripQueryOptions(options: Parameters<typeof client.comicStrip.get>[0]) {
  return {
    queryKey: getComicStripQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comicStrip.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicStrip<
  TData = Extract<Awaited<ReturnType<typeof client.comicStrip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comicStrip.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.comicStrip.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.comicStrip.get>>, { error: null }>['data'],
          ReturnType<typeof getComicStripQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comicStrip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicStripQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comicStrip.get({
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

export function getComicStripSearchQueryKey(
  options?: Parameters<typeof client.comicStrip.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comicStrip', '/comicStrip/search', keyArgs] as const
}

export function getComicStripSearchQueryOptions(
  options?: Parameters<typeof client.comicStrip.search.get>[0],
) {
  return {
    queryKey: getComicStripSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comicStrip.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicStripSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.comicStrip.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comicStrip.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.comicStrip.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.comicStrip.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComicStripSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comicStrip.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComicStripSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comicStrip.search.get({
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

export function getPostComicStripSearchMutationKey() {
  return ['comicStrip', '/comicStrip/search', 'POST'] as const
}

export function getPostComicStripSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comicStrip.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comicStrip.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comicStrip.search.post>[0]
      options?: Parameters<typeof client.comicStrip.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostComicStripSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comicStrip.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostComicStripSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.comicStrip.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.comicStrip.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.comicStrip.search.post>[0]
            options?: Parameters<typeof client.comicStrip.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostComicStripSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCompanyQueryKey(options: Parameters<typeof client.company.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company', keyArgs] as const
}

export function getCompanyQueryOptions(options: Parameters<typeof client.company.get>[0]) {
  return {
    queryKey: getCompanyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompany<
  TData = Extract<Awaited<ReturnType<typeof client.company.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.company.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.company.get>>, { error: null }>['data'],
          ReturnType<typeof getCompanyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.company.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company.get({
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

export function getCompanySearchQueryKey(
  options?: Parameters<typeof client.company.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['company', '/company/search', keyArgs] as const
}

export function getCompanySearchQueryOptions(
  options?: Parameters<typeof client.company.search.get>[0],
) {
  return {
    queryKey: getCompanySearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.company.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanySearch<
  TData = Extract<Awaited<ReturnType<typeof client.company.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.company.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.company.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.company.search.get>>, { error: null }>['data'],
          ReturnType<typeof getCompanySearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.company.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompanySearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.company.search.get({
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

export function getPostCompanySearchMutationKey() {
  return ['company', '/company/search', 'POST'] as const
}

export function getPostCompanySearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.company.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.company.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.company.search.post>[0]
      options?: Parameters<typeof client.company.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompanySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.company.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.company.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.company.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.company.search.post>[0]
            options?: Parameters<typeof client.company.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompanySearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConflictQueryKey(options: Parameters<typeof client.conflict.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conflict', '/conflict', keyArgs] as const
}

export function getConflictQueryOptions(options: Parameters<typeof client.conflict.get>[0]) {
  return {
    queryKey: getConflictQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conflict.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConflict<
  TData = Extract<Awaited<ReturnType<typeof client.conflict.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conflict.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conflict.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conflict.get>>, { error: null }>['data'],
          ReturnType<typeof getConflictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conflict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConflictQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conflict.get({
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

export function getConflictSearchQueryKey(
  options?: Parameters<typeof client.conflict.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conflict', '/conflict/search', keyArgs] as const
}

export function getConflictSearchQueryOptions(
  options?: Parameters<typeof client.conflict.search.get>[0],
) {
  return {
    queryKey: getConflictSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conflict.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConflictSearch<
  TData = Extract<Awaited<ReturnType<typeof client.conflict.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conflict.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conflict.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conflict.search.get>>, { error: null }>['data'],
          ReturnType<typeof getConflictSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conflict.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConflictSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conflict.search.get({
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

export function getPostConflictSearchMutationKey() {
  return ['conflict', '/conflict/search', 'POST'] as const
}

export function getPostConflictSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conflict.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conflict.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conflict.search.post>[0]
      options?: Parameters<typeof client.conflict.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConflictSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conflict.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConflictSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.conflict.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.conflict.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.conflict.search.post>[0]
            options?: Parameters<typeof client.conflict.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConflictSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getElementQueryKey(options: Parameters<typeof client.element.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['element', '/element', keyArgs] as const
}

export function getElementQueryOptions(options: Parameters<typeof client.element.get>[0]) {
  return {
    queryKey: getElementQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.element.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElement<
  TData = Extract<Awaited<ReturnType<typeof client.element.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.element.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.element.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.element.get>>, { error: null }>['data'],
          ReturnType<typeof getElementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.element.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElementQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.element.get({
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

export function getElementSearchQueryKey(
  options?: Parameters<typeof client.element.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['element', '/element/search', keyArgs] as const
}

export function getElementSearchQueryOptions(
  options?: Parameters<typeof client.element.search.get>[0],
) {
  return {
    queryKey: getElementSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.element.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElementSearch<
  TData = Extract<Awaited<ReturnType<typeof client.element.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.element.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.element.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.element.search.get>>, { error: null }>['data'],
          ReturnType<typeof getElementSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.element.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElementSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.element.search.get({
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

export function getPostElementSearchMutationKey() {
  return ['element', '/element/search', 'POST'] as const
}

export function getPostElementSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.element.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.element.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.element.search.post>[0]
      options?: Parameters<typeof client.element.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostElementSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.element.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostElementSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.element.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.element.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.element.search.post>[0]
            options?: Parameters<typeof client.element.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostElementSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEpisodeQueryKey(options: Parameters<typeof client.episode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episode', '/episode', keyArgs] as const
}

export function getEpisodeQueryOptions(options: Parameters<typeof client.episode.get>[0]) {
  return {
    queryKey: getEpisodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.episode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEpisode<
  TData = Extract<Awaited<ReturnType<typeof client.episode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.episode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.episode.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.episode.get>>, { error: null }>['data'],
          ReturnType<typeof getEpisodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.episode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEpisodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.episode.get({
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

export function getEpisodeSearchQueryKey(
  options?: Parameters<typeof client.episode.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episode', '/episode/search', keyArgs] as const
}

export function getEpisodeSearchQueryOptions(
  options?: Parameters<typeof client.episode.search.get>[0],
) {
  return {
    queryKey: getEpisodeSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.episode.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodeSearch<
  TData = Extract<Awaited<ReturnType<typeof client.episode.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.episode.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.episode.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.episode.search.get>>, { error: null }>['data'],
          ReturnType<typeof getEpisodeSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.episode.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEpisodeSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.episode.search.get({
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

export function getPostEpisodeSearchMutationKey() {
  return ['episode', '/episode/search', 'POST'] as const
}

export function getPostEpisodeSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.episode.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.episode.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.episode.search.post>[0]
      options?: Parameters<typeof client.episode.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEpisodeSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.episode.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEpisodeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.episode.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.episode.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.episode.search.post>[0]
            options?: Parameters<typeof client.episode.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEpisodeSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoodQueryKey(options: Parameters<typeof client.food.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food', keyArgs] as const
}

export function getFoodQueryOptions(options: Parameters<typeof client.food.get>[0]) {
  return {
    queryKey: getFoodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFood<
  TData = Extract<Awaited<ReturnType<typeof client.food.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.food.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.food.get>>, { error: null }>['data'],
          ReturnType<typeof getFoodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.get({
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

export function getFoodSearchQueryKey(options?: Parameters<typeof client.food.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/search', keyArgs] as const
}

export function getFoodSearchQueryOptions(options?: Parameters<typeof client.food.search.get>[0]) {
  return {
    queryKey: getFoodSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFoodSearch<
  TData = Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
          ReturnType<typeof getFoodSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.search.get({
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

export function getPostFoodSearchMutationKey() {
  return ['food', '/food/search', 'POST'] as const
}

export function getPostFoodSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.food.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.food.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.food.search.post>[0]
      options?: Parameters<typeof client.food.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoodSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.food.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFoodSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.food.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.food.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.food.search.post>[0]
            options?: Parameters<typeof client.food.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoodSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiteratureQueryKey(options: Parameters<typeof client.literature.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['literature', '/literature', keyArgs] as const
}

export function getLiteratureQueryOptions(options: Parameters<typeof client.literature.get>[0]) {
  return {
    queryKey: getLiteratureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.literature.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiterature<
  TData = Extract<Awaited<ReturnType<typeof client.literature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.literature.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.literature.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.literature.get>>, { error: null }>['data'],
          ReturnType<typeof getLiteratureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.literature.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiteratureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.literature.get({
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

export function getLiteratureSearchQueryKey(
  options?: Parameters<typeof client.literature.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['literature', '/literature/search', keyArgs] as const
}

export function getLiteratureSearchQueryOptions(
  options?: Parameters<typeof client.literature.search.get>[0],
) {
  return {
    queryKey: getLiteratureSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.literature.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiteratureSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.literature.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.literature.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.literature.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.literature.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiteratureSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.literature.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiteratureSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.literature.search.get({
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

export function getPostLiteratureSearchMutationKey() {
  return ['literature', '/literature/search', 'POST'] as const
}

export function getPostLiteratureSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.literature.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.literature.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.literature.search.post>[0]
      options?: Parameters<typeof client.literature.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiteratureSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.literature.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLiteratureSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.literature.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.literature.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.literature.search.post>[0]
            options?: Parameters<typeof client.literature.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiteratureSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLocationQueryKey(options: Parameters<typeof client.location.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['location', '/location', keyArgs] as const
}

export function getLocationQueryOptions(options: Parameters<typeof client.location.get>[0]) {
  return {
    queryKey: getLocationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.location.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocation<
  TData = Extract<Awaited<ReturnType<typeof client.location.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.location.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.location.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.location.get>>, { error: null }>['data'],
          ReturnType<typeof getLocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.location.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.location.get({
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

export function getLocationSearchQueryKey(
  options?: Parameters<typeof client.location.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['location', '/location/search', keyArgs] as const
}

export function getLocationSearchQueryOptions(
  options?: Parameters<typeof client.location.search.get>[0],
) {
  return {
    queryKey: getLocationSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.location.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocationSearch<
  TData = Extract<Awaited<ReturnType<typeof client.location.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.location.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.location.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.location.search.get>>, { error: null }>['data'],
          ReturnType<typeof getLocationSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.location.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocationSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.location.search.get({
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

export function getPostLocationSearchMutationKey() {
  return ['location', '/location/search', 'POST'] as const
}

export function getPostLocationSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.location.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.location.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.location.search.post>[0]
      options?: Parameters<typeof client.location.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocationSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.location.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLocationSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.location.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.location.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.location.search.post>[0]
            options?: Parameters<typeof client.location.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLocationSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMagazineQueryKey(options: Parameters<typeof client.magazine.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magazine', '/magazine', keyArgs] as const
}

export function getMagazineQueryOptions(options: Parameters<typeof client.magazine.get>[0]) {
  return {
    queryKey: getMagazineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.magazine.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMagazine<
  TData = Extract<Awaited<ReturnType<typeof client.magazine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magazine.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.magazine.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.magazine.get>>, { error: null }>['data'],
          ReturnType<typeof getMagazineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.magazine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMagazineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.magazine.get({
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

export function getMagazineSearchQueryKey(
  options?: Parameters<typeof client.magazine.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magazine', '/magazine/search', keyArgs] as const
}

export function getMagazineSearchQueryOptions(
  options?: Parameters<typeof client.magazine.search.get>[0],
) {
  return {
    queryKey: getMagazineSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.magazine.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMagazineSearch<
  TData = Extract<Awaited<ReturnType<typeof client.magazine.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magazine.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.magazine.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.magazine.search.get>>, { error: null }>['data'],
          ReturnType<typeof getMagazineSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.magazine.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMagazineSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.magazine.search.get({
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

export function getPostMagazineSearchMutationKey() {
  return ['magazine', '/magazine/search', 'POST'] as const
}

export function getPostMagazineSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.magazine.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.magazine.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.magazine.search.post>[0]
      options?: Parameters<typeof client.magazine.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMagazineSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.magazine.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMagazineSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.magazine.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.magazine.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.magazine.search.post>[0]
            options?: Parameters<typeof client.magazine.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMagazineSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMagazineSeriesQueryKey(
  options: Parameters<typeof client.magazineSeries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magazineSeries', '/magazineSeries', keyArgs] as const
}

export function getMagazineSeriesQueryOptions(
  options: Parameters<typeof client.magazineSeries.get>[0],
) {
  return {
    queryKey: getMagazineSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.magazineSeries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMagazineSeries<
  TData = Extract<Awaited<ReturnType<typeof client.magazineSeries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magazineSeries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.magazineSeries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.magazineSeries.get>>, { error: null }>['data'],
          ReturnType<typeof getMagazineSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.magazineSeries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMagazineSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.magazineSeries.get({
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

export function getMagazineSeriesSearchQueryKey(
  options?: Parameters<typeof client.magazineSeries.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magazineSeries', '/magazineSeries/search', keyArgs] as const
}

export function getMagazineSeriesSearchQueryOptions(
  options?: Parameters<typeof client.magazineSeries.search.get>[0],
) {
  return {
    queryKey: getMagazineSeriesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.magazineSeries.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMagazineSeriesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.magazineSeries.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magazineSeries.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.magazineSeries.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.magazineSeries.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMagazineSeriesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.magazineSeries.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMagazineSeriesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.magazineSeries.search.get({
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

export function getPostMagazineSeriesSearchMutationKey() {
  return ['magazineSeries', '/magazineSeries/search', 'POST'] as const
}

export function getPostMagazineSeriesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.magazineSeries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.magazineSeries.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.magazineSeries.search.post>[0]
      options?: Parameters<typeof client.magazineSeries.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMagazineSeriesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.magazineSeries.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMagazineSeriesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.magazineSeries.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.magazineSeries.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.magazineSeries.search.post>[0]
            options?: Parameters<typeof client.magazineSeries.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMagazineSeriesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMaterialQueryKey(options: Parameters<typeof client.material.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['material', '/material', keyArgs] as const
}

export function getMaterialQueryOptions(options: Parameters<typeof client.material.get>[0]) {
  return {
    queryKey: getMaterialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.material.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMaterial<
  TData = Extract<Awaited<ReturnType<typeof client.material.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.material.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.material.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.material.get>>, { error: null }>['data'],
          ReturnType<typeof getMaterialQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.material.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMaterialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.material.get({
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

export function getMaterialSearchQueryKey(
  options?: Parameters<typeof client.material.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['material', '/material/search', keyArgs] as const
}

export function getMaterialSearchQueryOptions(
  options?: Parameters<typeof client.material.search.get>[0],
) {
  return {
    queryKey: getMaterialSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.material.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMaterialSearch<
  TData = Extract<Awaited<ReturnType<typeof client.material.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.material.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.material.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.material.search.get>>, { error: null }>['data'],
          ReturnType<typeof getMaterialSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.material.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMaterialSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.material.search.get({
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

export function getPostMaterialSearchMutationKey() {
  return ['material', '/material/search', 'POST'] as const
}

export function getPostMaterialSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.material.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.material.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.material.search.post>[0]
      options?: Parameters<typeof client.material.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMaterialSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.material.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMaterialSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.material.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.material.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.material.search.post>[0]
            options?: Parameters<typeof client.material.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMaterialSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMedicalConditionQueryKey(
  options: Parameters<typeof client.medicalCondition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['medicalCondition', '/medicalCondition', keyArgs] as const
}

export function getMedicalConditionQueryOptions(
  options: Parameters<typeof client.medicalCondition.get>[0],
) {
  return {
    queryKey: getMedicalConditionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.medicalCondition.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMedicalCondition<
  TData = Extract<Awaited<ReturnType<typeof client.medicalCondition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.medicalCondition.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.medicalCondition.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.medicalCondition.get>>, { error: null }>['data'],
          ReturnType<typeof getMedicalConditionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.medicalCondition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMedicalConditionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.medicalCondition.get({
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

export function getMedicalConditionSearchQueryKey(
  options?: Parameters<typeof client.medicalCondition.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['medicalCondition', '/medicalCondition/search', keyArgs] as const
}

export function getMedicalConditionSearchQueryOptions(
  options?: Parameters<typeof client.medicalCondition.search.get>[0],
) {
  return {
    queryKey: getMedicalConditionSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.medicalCondition.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMedicalConditionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.medicalCondition.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.medicalCondition.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.medicalCondition.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.medicalCondition.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMedicalConditionSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.medicalCondition.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMedicalConditionSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.medicalCondition.search.get({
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

export function getPostMedicalConditionSearchMutationKey() {
  return ['medicalCondition', '/medicalCondition/search', 'POST'] as const
}

export function getPostMedicalConditionSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.medicalCondition.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.medicalCondition.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.medicalCondition.search.post>[0]
      options?: Parameters<typeof client.medicalCondition.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMedicalConditionSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.medicalCondition.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMedicalConditionSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.medicalCondition.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.medicalCondition.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.medicalCondition.search.post>[0]
            options?: Parameters<typeof client.medicalCondition.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMedicalConditionSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMovieQueryKey(options: Parameters<typeof client.movie.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie', keyArgs] as const
}

export function getMovieQueryOptions(options: Parameters<typeof client.movie.get>[0]) {
  return {
    queryKey: getMovieQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movie.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMovie<
  TData = Extract<Awaited<ReturnType<typeof client.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movie.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.movie.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.movie.get>>, { error: null }>['data'],
          ReturnType<typeof getMovieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMovieQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movie.get({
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

export function getMovieSearchQueryKey(options?: Parameters<typeof client.movie.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie/search', keyArgs] as const
}

export function getMovieSearchQueryOptions(
  options?: Parameters<typeof client.movie.search.get>[0],
) {
  return {
    queryKey: getMovieSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movie.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMovieSearch<
  TData = Extract<Awaited<ReturnType<typeof client.movie.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movie.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.movie.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.movie.search.get>>, { error: null }>['data'],
          ReturnType<typeof getMovieSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movie.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMovieSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movie.search.get({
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

export function getPostMovieSearchMutationKey() {
  return ['movie', '/movie/search', 'POST'] as const
}

export function getPostMovieSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.movie.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.movie.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.movie.search.post>[0]
      options?: Parameters<typeof client.movie.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMovieSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.movie.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMovieSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.movie.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.movie.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.movie.search.post>[0]
            options?: Parameters<typeof client.movie.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMovieSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOccupationQueryKey(options: Parameters<typeof client.occupation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['occupation', '/occupation', keyArgs] as const
}

export function getOccupationQueryOptions(options: Parameters<typeof client.occupation.get>[0]) {
  return {
    queryKey: getOccupationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.occupation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOccupation<
  TData = Extract<Awaited<ReturnType<typeof client.occupation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.occupation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.occupation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.occupation.get>>, { error: null }>['data'],
          ReturnType<typeof getOccupationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.occupation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOccupationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.occupation.get({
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

export function getOccupationSearchQueryKey(
  options?: Parameters<typeof client.occupation.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['occupation', '/occupation/search', keyArgs] as const
}

export function getOccupationSearchQueryOptions(
  options?: Parameters<typeof client.occupation.search.get>[0],
) {
  return {
    queryKey: getOccupationSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.occupation.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOccupationSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.occupation.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.occupation.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.occupation.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.occupation.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOccupationSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.occupation.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOccupationSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.occupation.search.get({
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

export function getPostOccupationSearchMutationKey() {
  return ['occupation', '/occupation/search', 'POST'] as const
}

export function getPostOccupationSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.occupation.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.occupation.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.occupation.search.post>[0]
      options?: Parameters<typeof client.occupation.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOccupationSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.occupation.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOccupationSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.occupation.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.occupation.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.occupation.search.post>[0]
            options?: Parameters<typeof client.occupation.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOccupationSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationQueryKey(options: Parameters<typeof client.organization.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization', keyArgs] as const
}

export function getOrganizationQueryOptions(
  options: Parameters<typeof client.organization.get>[0],
) {
  return {
    queryKey: getOrganizationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganization<
  TData = Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.organization.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization.get({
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

export function getOrganizationSearchQueryKey(
  options?: Parameters<typeof client.organization.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization/search', keyArgs] as const
}

export function getOrganizationSearchQueryOptions(
  options?: Parameters<typeof client.organization.search.get>[0],
) {
  return {
    queryKey: getOrganizationSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.organization.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization.search.get({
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

export function getPostOrganizationSearchMutationKey() {
  return ['organization', '/organization/search', 'POST'] as const
}

export function getPostOrganizationSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization.search.post>[0]
      options?: Parameters<typeof client.organization.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.organization.search.post>[0]
            options?: Parameters<typeof client.organization.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPerformerQueryKey(options: Parameters<typeof client.performer.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['performer', '/performer', keyArgs] as const
}

export function getPerformerQueryOptions(options: Parameters<typeof client.performer.get>[0]) {
  return {
    queryKey: getPerformerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.performer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePerformer<
  TData = Extract<Awaited<ReturnType<typeof client.performer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.performer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.performer.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.performer.get>>, { error: null }>['data'],
          ReturnType<typeof getPerformerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.performer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPerformerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.performer.get({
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

export function getPerformerSearchQueryKey(
  options?: Parameters<typeof client.performer.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['performer', '/performer/search', keyArgs] as const
}

export function getPerformerSearchQueryOptions(
  options?: Parameters<typeof client.performer.search.get>[0],
) {
  return {
    queryKey: getPerformerSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.performer.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePerformerSearch<
  TData = Extract<Awaited<ReturnType<typeof client.performer.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.performer.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.performer.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.performer.search.get>>, { error: null }>['data'],
          ReturnType<typeof getPerformerSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.performer.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPerformerSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.performer.search.get({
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

export function getPostPerformerSearchMutationKey() {
  return ['performer', '/performer/search', 'POST'] as const
}

export function getPostPerformerSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.performer.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.performer.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.performer.search.post>[0]
      options?: Parameters<typeof client.performer.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPerformerSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.performer.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPerformerSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.performer.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.performer.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.performer.search.post>[0]
            options?: Parameters<typeof client.performer.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPerformerSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeasonQueryKey(options: Parameters<typeof client.season.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['season', '/season', keyArgs] as const
}

export function getSeasonQueryOptions(options: Parameters<typeof client.season.get>[0]) {
  return {
    queryKey: getSeasonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.season.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeason<
  TData = Extract<Awaited<ReturnType<typeof client.season.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.season.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.season.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.season.get>>, { error: null }>['data'],
          ReturnType<typeof getSeasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.season.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeasonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.season.get({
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

export function getSeasonSearchQueryKey(options?: Parameters<typeof client.season.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['season', '/season/search', keyArgs] as const
}

export function getSeasonSearchQueryOptions(
  options?: Parameters<typeof client.season.search.get>[0],
) {
  return {
    queryKey: getSeasonSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.season.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeasonSearch<
  TData = Extract<Awaited<ReturnType<typeof client.season.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.season.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.season.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.season.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSeasonSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.season.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeasonSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.season.search.get({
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

export function getPostSeasonSearchMutationKey() {
  return ['season', '/season/search', 'POST'] as const
}

export function getPostSeasonSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.season.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.season.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.season.search.post>[0]
      options?: Parameters<typeof client.season.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeasonSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.season.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeasonSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.season.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.season.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.season.search.post>[0]
            options?: Parameters<typeof client.season.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSeasonSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeriesQueryKey(options: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions(options: Parameters<typeof client.series.get>[0]) {
  return {
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.get({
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

export function getSeriesSearchQueryKey(options?: Parameters<typeof client.series.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series/search', keyArgs] as const
}

export function getSeriesSearchQueryOptions(
  options?: Parameters<typeof client.series.search.get>[0],
) {
  return {
    queryKey: getSeriesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeriesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.series.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.series.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.search.get({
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

export function getPostSeriesSearchMutationKey() {
  return ['series', '/series/search', 'POST'] as const
}

export function getPostSeriesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.series.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.series.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.series.search.post>[0]
      options?: Parameters<typeof client.series.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeriesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.series.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.series.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.series.search.post>[0]
            options?: Parameters<typeof client.series.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSeriesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSoundtrackQueryKey(options: Parameters<typeof client.soundtrack.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['soundtrack', '/soundtrack', keyArgs] as const
}

export function getSoundtrackQueryOptions(options: Parameters<typeof client.soundtrack.get>[0]) {
  return {
    queryKey: getSoundtrackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.soundtrack.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSoundtrack<
  TData = Extract<Awaited<ReturnType<typeof client.soundtrack.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.soundtrack.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.soundtrack.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.soundtrack.get>>, { error: null }>['data'],
          ReturnType<typeof getSoundtrackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.soundtrack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSoundtrackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.soundtrack.get({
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

export function getSoundtrackSearchQueryKey(
  options?: Parameters<typeof client.soundtrack.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['soundtrack', '/soundtrack/search', keyArgs] as const
}

export function getSoundtrackSearchQueryOptions(
  options?: Parameters<typeof client.soundtrack.search.get>[0],
) {
  return {
    queryKey: getSoundtrackSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.soundtrack.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSoundtrackSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.soundtrack.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.soundtrack.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.soundtrack.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.soundtrack.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSoundtrackSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.soundtrack.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSoundtrackSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.soundtrack.search.get({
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

export function getPostSoundtrackSearchMutationKey() {
  return ['soundtrack', '/soundtrack/search', 'POST'] as const
}

export function getPostSoundtrackSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.soundtrack.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.soundtrack.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.soundtrack.search.post>[0]
      options?: Parameters<typeof client.soundtrack.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSoundtrackSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.soundtrack.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSoundtrackSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.soundtrack.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.soundtrack.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.soundtrack.search.post>[0]
            options?: Parameters<typeof client.soundtrack.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSoundtrackSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacecraftQueryKey(options: Parameters<typeof client.spacecraft.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spacecraft', '/spacecraft', keyArgs] as const
}

export function getSpacecraftQueryOptions(options: Parameters<typeof client.spacecraft.get>[0]) {
  return {
    queryKey: getSpacecraftQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spacecraft.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacecraft<
  TData = Extract<Awaited<ReturnType<typeof client.spacecraft.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraft.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spacecraft.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spacecraft.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacecraftQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spacecraft.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacecraftQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spacecraft.get({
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

export function getSpacecraftSearchQueryKey(
  options?: Parameters<typeof client.spacecraft.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spacecraft', '/spacecraft/search', keyArgs] as const
}

export function getSpacecraftSearchQueryOptions(
  options?: Parameters<typeof client.spacecraft.search.get>[0],
) {
  return {
    queryKey: getSpacecraftSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spacecraft.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacecraftSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.spacecraft.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraft.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.spacecraft.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.spacecraft.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacecraftSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spacecraft.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacecraftSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spacecraft.search.get({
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

export function getPostSpacecraftSearchMutationKey() {
  return ['spacecraft', '/spacecraft/search', 'POST'] as const
}

export function getPostSpacecraftSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraft.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spacecraft.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spacecraft.search.post>[0]
      options?: Parameters<typeof client.spacecraft.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacecraftSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spacecraft.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacecraftSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraft.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.spacecraft.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.spacecraft.search.post>[0]
            options?: Parameters<typeof client.spacecraft.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacecraftSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacecraftClassQueryKey(
  options: Parameters<typeof client.spacecraftClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spacecraftClass', '/spacecraftClass', keyArgs] as const
}

export function getSpacecraftClassQueryOptions(
  options: Parameters<typeof client.spacecraftClass.get>[0],
) {
  return {
    queryKey: getSpacecraftClassQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spacecraftClass.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacecraftClass<
  TData = Extract<Awaited<ReturnType<typeof client.spacecraftClass.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraftClass.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spacecraftClass.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spacecraftClass.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacecraftClassQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spacecraftClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacecraftClassQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spacecraftClass.get({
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

export function getSpacecraftClassSearchQueryKey(
  options?: Parameters<typeof client.spacecraftClass.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spacecraftClass', '/spacecraftClass/search', keyArgs] as const
}

export function getSpacecraftClassSearchQueryOptions(
  options?: Parameters<typeof client.spacecraftClass.search.get>[0],
) {
  return {
    queryKey: getSpacecraftClassSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spacecraftClass.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacecraftClassSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.spacecraftClass.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraftClass.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.spacecraftClass.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.spacecraftClass.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacecraftClassSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spacecraftClass.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacecraftClassSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spacecraftClass.search.get({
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

export function getPostSpacecraftClassSearchMutationKey() {
  return ['spacecraftClass', '/spacecraftClass/search', 'POST'] as const
}

export function getPostSpacecraftClassSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraftClass.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.spacecraftClass.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.spacecraftClass.search.post>[0]
      options?: Parameters<typeof client.spacecraftClass.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacecraftClassSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spacecraftClass.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacecraftClassSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.spacecraftClass.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.spacecraftClass.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.spacecraftClass.search.post>[0]
            options?: Parameters<typeof client.spacecraftClass.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacecraftClassSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpeciesQueryKey(options: Parameters<typeof client.species.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['species', '/species', keyArgs] as const
}

export function getSpeciesQueryOptions(options: Parameters<typeof client.species.get>[0]) {
  return {
    queryKey: getSpeciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.species.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpecies<
  TData = Extract<Awaited<ReturnType<typeof client.species.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.species.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.species.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.species.get>>, { error: null }>['data'],
          ReturnType<typeof getSpeciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.species.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpeciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.species.get({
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

export function getSpeciesSearchQueryKey(
  options?: Parameters<typeof client.species.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['species', '/species/search', keyArgs] as const
}

export function getSpeciesSearchQueryOptions(
  options?: Parameters<typeof client.species.search.get>[0],
) {
  return {
    queryKey: getSpeciesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.species.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpeciesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.species.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.species.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.species.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.species.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSpeciesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.species.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpeciesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.species.search.get({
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

export function getPostSpeciesSearchMutationKey() {
  return ['species', '/species/search', 'POST'] as const
}

export function getPostSpeciesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.species.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.species.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.species.search.post>[0]
      options?: Parameters<typeof client.species.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpeciesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.species.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpeciesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.species.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.species.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.species.search.post>[0]
            options?: Parameters<typeof client.species.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpeciesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStaffQueryKey(options: Parameters<typeof client.staff.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['staff', '/staff', keyArgs] as const
}

export function getStaffQueryOptions(options: Parameters<typeof client.staff.get>[0]) {
  return {
    queryKey: getStaffQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.staff.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStaff<
  TData = Extract<Awaited<ReturnType<typeof client.staff.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.staff.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.staff.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.staff.get>>, { error: null }>['data'],
          ReturnType<typeof getStaffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.staff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStaffQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.staff.get({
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

export function getStaffSearchQueryKey(options?: Parameters<typeof client.staff.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['staff', '/staff/search', keyArgs] as const
}

export function getStaffSearchQueryOptions(
  options?: Parameters<typeof client.staff.search.get>[0],
) {
  return {
    queryKey: getStaffSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.staff.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStaffSearch<
  TData = Extract<Awaited<ReturnType<typeof client.staff.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.staff.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.staff.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.staff.search.get>>, { error: null }>['data'],
          ReturnType<typeof getStaffSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.staff.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStaffSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.staff.search.get({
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

export function getPostStaffSearchMutationKey() {
  return ['staff', '/staff/search', 'POST'] as const
}

export function getPostStaffSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.staff.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.staff.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.staff.search.post>[0]
      options?: Parameters<typeof client.staff.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStaffSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.staff.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStaffSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.staff.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.staff.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.staff.search.post>[0]
            options?: Parameters<typeof client.staff.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStaffSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechnologyQueryKey(options: Parameters<typeof client.technology.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['technology', '/technology', keyArgs] as const
}

export function getTechnologyQueryOptions(options: Parameters<typeof client.technology.get>[0]) {
  return {
    queryKey: getTechnologyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.technology.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTechnology<
  TData = Extract<Awaited<ReturnType<typeof client.technology.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.technology.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.technology.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.technology.get>>, { error: null }>['data'],
          ReturnType<typeof getTechnologyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.technology.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTechnologyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.technology.get({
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

export function getTechnologySearchQueryKey(
  options?: Parameters<typeof client.technology.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['technology', '/technology/search', keyArgs] as const
}

export function getTechnologySearchQueryOptions(
  options?: Parameters<typeof client.technology.search.get>[0],
) {
  return {
    queryKey: getTechnologySearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.technology.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTechnologySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.technology.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.technology.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.technology.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.technology.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTechnologySearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.technology.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTechnologySearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.technology.search.get({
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

export function getPostTechnologySearchMutationKey() {
  return ['technology', '/technology/search', 'POST'] as const
}

export function getPostTechnologySearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.technology.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.technology.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.technology.search.post>[0]
      options?: Parameters<typeof client.technology.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTechnologySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.technology.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTechnologySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.technology.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.technology.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.technology.search.post>[0]
            options?: Parameters<typeof client.technology.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTechnologySearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTitleQueryKey(options: Parameters<typeof client.title.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['title', '/title', keyArgs] as const
}

export function getTitleQueryOptions(options: Parameters<typeof client.title.get>[0]) {
  return {
    queryKey: getTitleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.title.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTitle<
  TData = Extract<Awaited<ReturnType<typeof client.title.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.title.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.title.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.title.get>>, { error: null }>['data'],
          ReturnType<typeof getTitleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.title.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTitleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.title.get({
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

export function getTitleSearchQueryKey(options?: Parameters<typeof client.title.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['title', '/title/search', keyArgs] as const
}

export function getTitleSearchQueryOptions(
  options?: Parameters<typeof client.title.search.get>[0],
) {
  return {
    queryKey: getTitleSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.title.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTitleSearch<
  TData = Extract<Awaited<ReturnType<typeof client.title.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.title.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.title.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.title.search.get>>, { error: null }>['data'],
          ReturnType<typeof getTitleSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.title.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTitleSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.title.search.get({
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

export function getPostTitleSearchMutationKey() {
  return ['title', '/title/search', 'POST'] as const
}

export function getPostTitleSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.title.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.title.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.title.search.post>[0]
      options?: Parameters<typeof client.title.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTitleSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.title.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTitleSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.title.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.title.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.title.search.post>[0]
            options?: Parameters<typeof client.title.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTitleSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTradingCardQueryKey(options: Parameters<typeof client.tradingCard.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tradingCard', '/tradingCard', keyArgs] as const
}

export function getTradingCardQueryOptions(options: Parameters<typeof client.tradingCard.get>[0]) {
  return {
    queryKey: getTradingCardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tradingCard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTradingCard<
  TData = Extract<Awaited<ReturnType<typeof client.tradingCard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tradingCard.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tradingCard.get>>, { error: null }>['data'],
          ReturnType<typeof getTradingCardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tradingCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTradingCardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tradingCard.get({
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

export function getTradingCardSearchQueryKey(
  options?: Parameters<typeof client.tradingCard.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tradingCard', '/tradingCard/search', keyArgs] as const
}

export function getTradingCardSearchQueryOptions(
  options?: Parameters<typeof client.tradingCard.search.get>[0],
) {
  return {
    queryKey: getTradingCardSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tradingCard.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTradingCardSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.tradingCard.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCard.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tradingCard.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tradingCard.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTradingCardSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tradingCard.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTradingCardSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tradingCard.search.get({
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

export function getPostTradingCardSearchMutationKey() {
  return ['tradingCard', '/tradingCard/search', 'POST'] as const
}

export function getPostTradingCardSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCard.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tradingCard.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tradingCard.search.post>[0]
      options?: Parameters<typeof client.tradingCard.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTradingCardSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tradingCard.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTradingCardSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCard.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tradingCard.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tradingCard.search.post>[0]
            options?: Parameters<typeof client.tradingCard.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTradingCardSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTradingCardDeckQueryKey(
  options: Parameters<typeof client.tradingCardDeck.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tradingCardDeck', '/tradingCardDeck', keyArgs] as const
}

export function getTradingCardDeckQueryOptions(
  options: Parameters<typeof client.tradingCardDeck.get>[0],
) {
  return {
    queryKey: getTradingCardDeckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tradingCardDeck.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTradingCardDeck<
  TData = Extract<Awaited<ReturnType<typeof client.tradingCardDeck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardDeck.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tradingCardDeck.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tradingCardDeck.get>>, { error: null }>['data'],
          ReturnType<typeof getTradingCardDeckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tradingCardDeck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTradingCardDeckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tradingCardDeck.get({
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

export function getTradingCardDeckSearchQueryKey(
  options?: Parameters<typeof client.tradingCardDeck.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tradingCardDeck', '/tradingCardDeck/search', keyArgs] as const
}

export function getTradingCardDeckSearchQueryOptions(
  options?: Parameters<typeof client.tradingCardDeck.search.get>[0],
) {
  return {
    queryKey: getTradingCardDeckSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tradingCardDeck.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTradingCardDeckSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.tradingCardDeck.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardDeck.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tradingCardDeck.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tradingCardDeck.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTradingCardDeckSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tradingCardDeck.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTradingCardDeckSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tradingCardDeck.search.get({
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

export function getPostTradingCardDeckSearchMutationKey() {
  return ['tradingCardDeck', '/tradingCardDeck/search', 'POST'] as const
}

export function getPostTradingCardDeckSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardDeck.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.tradingCardDeck.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.tradingCardDeck.search.post>[0]
      options?: Parameters<typeof client.tradingCardDeck.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTradingCardDeckSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tradingCardDeck.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTradingCardDeckSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardDeck.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tradingCardDeck.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tradingCardDeck.search.post>[0]
            options?: Parameters<typeof client.tradingCardDeck.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTradingCardDeckSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTradingCardSetQueryKey(
  options: Parameters<typeof client.tradingCardSet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tradingCardSet', '/tradingCardSet', keyArgs] as const
}

export function getTradingCardSetQueryOptions(
  options: Parameters<typeof client.tradingCardSet.get>[0],
) {
  return {
    queryKey: getTradingCardSetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tradingCardSet.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTradingCardSet<
  TData = Extract<Awaited<ReturnType<typeof client.tradingCardSet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardSet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tradingCardSet.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tradingCardSet.get>>, { error: null }>['data'],
          ReturnType<typeof getTradingCardSetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tradingCardSet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTradingCardSetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tradingCardSet.get({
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

export function getTradingCardSetSearchQueryKey(
  options?: Parameters<typeof client.tradingCardSet.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tradingCardSet', '/tradingCardSet/search', keyArgs] as const
}

export function getTradingCardSetSearchQueryOptions(
  options?: Parameters<typeof client.tradingCardSet.search.get>[0],
) {
  return {
    queryKey: getTradingCardSetSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tradingCardSet.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTradingCardSetSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.tradingCardSet.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardSet.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tradingCardSet.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tradingCardSet.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTradingCardSetSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tradingCardSet.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTradingCardSetSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tradingCardSet.search.get({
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

export function getPostTradingCardSetSearchMutationKey() {
  return ['tradingCardSet', '/tradingCardSet/search', 'POST'] as const
}

export function getPostTradingCardSetSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardSet.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tradingCardSet.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tradingCardSet.search.post>[0]
      options?: Parameters<typeof client.tradingCardSet.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTradingCardSetSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tradingCardSet.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTradingCardSetSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.tradingCardSet.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tradingCardSet.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tradingCardSet.search.post>[0]
            options?: Parameters<typeof client.tradingCardSet.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTradingCardSetSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideoGameQueryKey(options: Parameters<typeof client.videoGame.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videoGame', '/videoGame', keyArgs] as const
}

export function getVideoGameQueryOptions(options: Parameters<typeof client.videoGame.get>[0]) {
  return {
    queryKey: getVideoGameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.videoGame.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVideoGame<
  TData = Extract<Awaited<ReturnType<typeof client.videoGame.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videoGame.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.videoGame.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.videoGame.get>>, { error: null }>['data'],
          ReturnType<typeof getVideoGameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.videoGame.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVideoGameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.videoGame.get({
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

export function getVideoGameSearchQueryKey(
  options?: Parameters<typeof client.videoGame.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videoGame', '/videoGame/search', keyArgs] as const
}

export function getVideoGameSearchQueryOptions(
  options?: Parameters<typeof client.videoGame.search.get>[0],
) {
  return {
    queryKey: getVideoGameSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.videoGame.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVideoGameSearch<
  TData = Extract<Awaited<ReturnType<typeof client.videoGame.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videoGame.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.videoGame.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.videoGame.search.get>>, { error: null }>['data'],
          ReturnType<typeof getVideoGameSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videoGame.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVideoGameSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.videoGame.search.get({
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

export function getPostVideoGameSearchMutationKey() {
  return ['videoGame', '/videoGame/search', 'POST'] as const
}

export function getPostVideoGameSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.videoGame.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.videoGame.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.videoGame.search.post>[0]
      options?: Parameters<typeof client.videoGame.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideoGameSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videoGame.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideoGameSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.videoGame.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.videoGame.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.videoGame.search.post>[0]
            options?: Parameters<typeof client.videoGame.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVideoGameSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideoReleaseQueryKey(options: Parameters<typeof client.videoRelease.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videoRelease', '/videoRelease', keyArgs] as const
}

export function getVideoReleaseQueryOptions(
  options: Parameters<typeof client.videoRelease.get>[0],
) {
  return {
    queryKey: getVideoReleaseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.videoRelease.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVideoRelease<
  TData = Extract<Awaited<ReturnType<typeof client.videoRelease.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videoRelease.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.videoRelease.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.videoRelease.get>>, { error: null }>['data'],
          ReturnType<typeof getVideoReleaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.videoRelease.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVideoReleaseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.videoRelease.get({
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

export function getVideoReleaseSearchQueryKey(
  options?: Parameters<typeof client.videoRelease.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videoRelease', '/videoRelease/search', keyArgs] as const
}

export function getVideoReleaseSearchQueryOptions(
  options?: Parameters<typeof client.videoRelease.search.get>[0],
) {
  return {
    queryKey: getVideoReleaseSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.videoRelease.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVideoReleaseSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.videoRelease.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videoRelease.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.videoRelease.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.videoRelease.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideoReleaseSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videoRelease.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVideoReleaseSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.videoRelease.search.get({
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

export function getPostVideoReleaseSearchMutationKey() {
  return ['videoRelease', '/videoRelease/search', 'POST'] as const
}

export function getPostVideoReleaseSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.videoRelease.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.videoRelease.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.videoRelease.search.post>[0]
      options?: Parameters<typeof client.videoRelease.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideoReleaseSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videoRelease.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideoReleaseSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.videoRelease.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.videoRelease.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.videoRelease.search.post>[0]
            options?: Parameters<typeof client.videoRelease.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVideoReleaseSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWeaponQueryKey(options: Parameters<typeof client.weapon.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['weapon', '/weapon', keyArgs] as const
}

export function getWeaponQueryOptions(options: Parameters<typeof client.weapon.get>[0]) {
  return {
    queryKey: getWeaponQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.weapon.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWeapon<
  TData = Extract<Awaited<ReturnType<typeof client.weapon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.weapon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.weapon.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.weapon.get>>, { error: null }>['data'],
          ReturnType<typeof getWeaponQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.weapon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWeaponQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.weapon.get({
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

export function getWeaponSearchQueryKey(options?: Parameters<typeof client.weapon.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['weapon', '/weapon/search', keyArgs] as const
}

export function getWeaponSearchQueryOptions(
  options?: Parameters<typeof client.weapon.search.get>[0],
) {
  return {
    queryKey: getWeaponSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.weapon.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWeaponSearch<
  TData = Extract<Awaited<ReturnType<typeof client.weapon.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.weapon.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.weapon.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.weapon.search.get>>, { error: null }>['data'],
          ReturnType<typeof getWeaponSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.weapon.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWeaponSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.weapon.search.get({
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

export function getPostWeaponSearchMutationKey() {
  return ['weapon', '/weapon/search', 'POST'] as const
}

export function getPostWeaponSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.weapon.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.weapon.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.weapon.search.post>[0]
      options?: Parameters<typeof client.weapon.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWeaponSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.weapon.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWeaponSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.weapon.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.weapon.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.weapon.search.post>[0]
            options?: Parameters<typeof client.weapon.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWeaponSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
