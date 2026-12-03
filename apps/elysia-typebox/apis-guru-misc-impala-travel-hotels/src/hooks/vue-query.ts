import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getBookingsKey() {
  return ['bookings'] as const
}

export function getHotelsKey() {
  return ['hotels'] as const
}

export function getBookingsQueryKey(options?: Parameters<typeof client.bookings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bookings', '/bookings', keyArgs] as const
}

export function getBookingsQueryOptions(options?: Parameters<typeof client.bookings.get>[0]) {
  return {
    queryKey: getBookingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookings<
  TData = Extract<Awaited<ReturnType<typeof client.bookings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bookings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bookings.get>>, { error: null }>['data'],
          ReturnType<typeof getBookingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookings.get({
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

export function getPostBookingsMutationKey() {
  return ['bookings', '/bookings', 'POST'] as const
}

export function getPostBookingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bookings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bookings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bookings.post>[0]
      options?: Parameters<typeof client.bookings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookings<
  TError = Exclude<Awaited<ReturnType<typeof client.bookings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bookings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bookings.post>[0]
            options?: Parameters<typeof client.bookings.post>[1]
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
  const mutationDefaults = getPostBookingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookingsBookingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
) {
  return ['bookings', '/bookings/{bookingId}', toValue(params)] as const
}

export function getBookingsBookingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
  options?: Parameters<ReturnType<typeof client.bookings>['get']>[0],
) {
  return {
    queryKey: computed(() => getBookingsBookingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookingsBookingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookingsBookingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookingsBookingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBookingsBookingIdMutationKey() {
  return ['bookings', '/bookings/{bookingId}', 'PUT'] as const
}

export function getPutBookingsBookingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.bookings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBookingsBookingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookings(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBookingsBookingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.bookings>['put']>[1]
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
  const mutationDefaults = getPutBookingsBookingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBookingsBookingIdMutationKey() {
  return ['bookings', '/bookings/{bookingId}', 'DELETE'] as const
}

export function getDeleteBookingsBookingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bookings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bookings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBookingsBookingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBookingsBookingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bookings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bookings>['delete']>[1]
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
  const mutationDefaults = getDeleteBookingsBookingIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBookingsBookingIdBookingContactMutationKey() {
  return ['bookings', '/bookings/{bookingId}/booking-contact', 'PUT'] as const
}

export function getPutBookingsBookingIdBookingContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['booking-contact']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookings>['booking-contact']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookings>['booking-contact']['put']>[0]
      options?: Parameters<ReturnType<typeof client.bookings>['booking-contact']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBookingsBookingIdBookingContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .bookings(toValue(params))
        ['booking-contact'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBookingsBookingIdBookingContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['booking-contact']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['booking-contact']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookings>['booking-contact']['put']>[0]
            options?: Parameters<ReturnType<typeof client.bookings>['booking-contact']['put']>[1]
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
  const mutationDefaults = getPutBookingsBookingIdBookingContactMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHotelsQueryKey(options?: Parameters<typeof client.hotels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hotels', '/hotels', keyArgs] as const
}

export function getHotelsQueryOptions(options?: Parameters<typeof client.hotels.get>[0]) {
  return {
    queryKey: getHotelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hotels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHotels<
  TData = Extract<Awaited<ReturnType<typeof client.hotels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hotels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hotels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hotels.get>>, { error: null }>['data'],
          ReturnType<typeof getHotelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hotels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHotelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hotels.get({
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

export function getHotelsHotelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  options?: Parameters<ReturnType<typeof client.hotels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hotels', '/hotels/{hotelId}', toValue(params), keyArgs] as const
}

export function getHotelsHotelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  options?: Parameters<ReturnType<typeof client.hotels>['get']>[0],
) {
  return {
    queryKey: computed(() => getHotelsHotelIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hotels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHotelsHotelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHotelsHotelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hotels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHotelsHotelIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hotels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHotelsHotelIdRatePlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
) {
  return ['hotels', '/hotels/{hotelId}/rate-plans', toValue(params)] as const
}

export function getHotelsHotelIdRatePlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  options?: Parameters<ReturnType<typeof client.hotels>['rate-plans']['get']>[0],
) {
  return {
    queryKey: computed(() => getHotelsHotelIdRatePlansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hotels(toValue(params))
        ['rate-plans'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHotelsHotelIdRatePlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHotelsHotelIdRatePlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hotels>['rate-plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHotelsHotelIdRatePlansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hotels(toValue(params))
          ['rate-plans'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHotelsHotelIdRatePlansRatePlanIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hotels>['rate-plans']>[0]>,
) {
  return [
    'hotels',
    '/hotels/{hotelId}/rate-plans/{ratePlanId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getHotelsHotelIdRatePlansRatePlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hotels>['rate-plans']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHotelsHotelIdRatePlansRatePlanIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hotels(toValue(params))
        ['rate-plans'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHotelsHotelIdRatePlansRatePlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hotels>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hotels>['rate-plans']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHotelsHotelIdRatePlansRatePlanIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHotelsHotelIdRatePlansRatePlanIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hotels(toValue(params))
          ['rate-plans'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
