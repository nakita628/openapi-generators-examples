import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getBookingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bookings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookings.get>>['error'], null>,
>(options?: Parameters<typeof client.bookings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bookings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBookingsQueryKey>
  >({
    queryKey: getBookingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bookings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBookings<
  TData = Extract<Awaited<ReturnType<typeof client.bookings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bookings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.bookings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBookingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bookings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBookingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBookings<
  TError = Exclude<Awaited<ReturnType<typeof client.bookings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bookings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bookings.post>[0]
            options?: Parameters<typeof client.bookings.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBookingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBookingsBookingIdQueryKey(params: Parameters<typeof client.bookings>[0]) {
  return ['bookings', '/bookings/{bookingId}', params] as const
}

export function getBookingsBookingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bookings>[0],
  options?: Parameters<ReturnType<typeof client.bookings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBookingsBookingIdQueryKey>
  >({
    queryKey: getBookingsBookingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bookings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBookingsBookingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.bookings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBookingsBookingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBookingsBookingIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutBookingsBookingIdMutationKey() {
  return ['bookings', '/bookings/{bookingId}', 'PUT'] as const
}

export function getPutBookingsBookingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bookings>[0]) {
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
      const { data, error } = await client.bookings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBookingsBookingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bookings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBookingsBookingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookings>[0]) {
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
      const { data, error } = await client.bookings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBookingsBookingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBookingsBookingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.bookings>[0]) {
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
      const { data, error } = await client.bookings(params)['booking-contact'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBookingsBookingIdBookingContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['booking-contact']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bookings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBookingsBookingIdBookingContactMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHotelsQueryKey(options?: Parameters<typeof client.hotels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hotels', '/hotels', keyArgs] as const
}

export function getHotelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hotels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hotels.get>>['error'], null>,
>(options?: Parameters<typeof client.hotels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hotels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHotelsQueryKey>
  >({
    queryKey: getHotelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hotels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHotels<
  TData = Extract<Awaited<ReturnType<typeof client.hotels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hotels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hotels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHotelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hotels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHotelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHotelsHotelIdQueryKey(
  params: Parameters<typeof client.hotels>[0],
  options?: Parameters<ReturnType<typeof client.hotels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hotels', '/hotels/{hotelId}', params, keyArgs] as const
}

export function getHotelsHotelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hotels>[0],
  options?: Parameters<ReturnType<typeof client.hotels>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHotelsHotelIdQueryKey>
  >({
    queryKey: getHotelsHotelIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hotels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHotelsHotelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.hotels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hotels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHotelsHotelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hotels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHotelsHotelIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getHotelsHotelIdRatePlansQueryKey(params: Parameters<typeof client.hotels>[0]) {
  return ['hotels', '/hotels/{hotelId}/rate-plans', params] as const
}

export function getHotelsHotelIdRatePlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hotels>[0],
  options?: Parameters<ReturnType<typeof client.hotels>['rate-plans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHotelsHotelIdRatePlansQueryKey>
  >({
    queryKey: getHotelsHotelIdRatePlansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hotels(params)
        ['rate-plans'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHotelsHotelIdRatePlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hotels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hotels>['rate-plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHotelsHotelIdRatePlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hotels>['rate-plans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHotelsHotelIdRatePlansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHotelsHotelIdRatePlansRatePlanIdQueryKey(
  params: Parameters<typeof client.hotels>[0],
  params2: Parameters<ReturnType<typeof client.hotels>['rate-plans']>[0],
) {
  return ['hotels', '/hotels/{hotelId}/rate-plans/{ratePlanId}', params, params2] as const
}

export function getHotelsHotelIdRatePlansRatePlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hotels>[0],
  params2: Parameters<ReturnType<typeof client.hotels>['rate-plans']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHotelsHotelIdRatePlansRatePlanIdQueryKey>
  >({
    queryKey: getHotelsHotelIdRatePlansRatePlanIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hotels(params)
        ['rate-plans'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHotelsHotelIdRatePlansRatePlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hotels>[0],
  params2: () => Parameters<ReturnType<typeof client.hotels>['rate-plans']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHotelsHotelIdRatePlansRatePlanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.hotels>['rate-plans']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHotelsHotelIdRatePlansRatePlanIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
