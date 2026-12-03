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

export function getAvailableKey() {
  return ['available'] as const
}

export function getBookingKey() {
  return ['booking'] as const
}

export function getBookingsKey() {
  return ['bookings'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getMerchantKey() {
  return ['merchant'] as const
}

export function getProductKey() {
  return ['product'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getTaxonomyKey() {
  return ['taxonomy'] as const
}

export function getPostAvailableProductsMutationKey() {
  return ['available', '/available/products', 'POST'] as const
}

export function getPostAvailableProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.available.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.available.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.available.products.post>[0]
      options: Parameters<typeof client.available.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAvailableProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.available.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAvailableProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.available.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.available.products.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.available.products.post>[0]
            options: Parameters<typeof client.available.products.post>[1]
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
  const mutationDefaults = getPostAvailableProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBookingAvailabilityMutationKey() {
  return ['booking', '/booking/availability', 'POST'] as const
}

export function getPostBookingAvailabilityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.availability.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.booking.availability.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.booking.availability.post>[0]
      options: Parameters<typeof client.booking.availability.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.availability.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingAvailability<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.availability.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.availability.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.booking.availability.post>[0]
            options: Parameters<typeof client.booking.availability.post>[1]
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
  const mutationDefaults = getPostBookingAvailabilityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookingAvailabilityDatesQueryKey(
  options: Parameters<typeof client.booking.availability.dates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/availability/dates', keyArgs] as const
}

export function getBookingAvailabilityDatesQueryOptions(
  options: Parameters<typeof client.booking.availability.dates.get>[0],
) {
  return {
    queryKey: getBookingAvailabilityDatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.booking.availability.dates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookingAvailabilityDates<
  TData = Extract<
    Awaited<ReturnType<typeof client.booking.availability.dates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.dates.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.availability.dates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.booking.availability.dates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookingAvailabilityDatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.booking.availability.dates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookingAvailabilityDatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.booking.availability.dates.get({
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

export function getPostBookingAvailabilityTourgradesMutationKey() {
  return ['booking', '/booking/availability/tourgrades', 'POST'] as const
}

export function getPostBookingAvailabilityTourgradesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.tourgrades.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.booking.availability.tourgrades.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.booking.availability.tourgrades.post>[0]
      options: Parameters<typeof client.booking.availability.tourgrades.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingAvailabilityTourgradesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.availability.tourgrades.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingAvailabilityTourgrades<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.tourgrades.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.availability.tourgrades.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.booking.availability.tourgrades.post>[0]
            options: Parameters<typeof client.booking.availability.tourgrades.post>[1]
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
  const mutationDefaults = getPostBookingAvailabilityTourgradesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBookingAvailabilityTourgradesPricingmatrixMutationKey() {
  return ['booking', '/booking/availability/tourgrades/pricingmatrix', 'POST'] as const
}

export function getPostBookingAvailabilityTourgradesPricingmatrixMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.tourgrades.pricingmatrix.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.booking.availability.tourgrades.pricingmatrix.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[0]
      options: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingAvailabilityTourgradesPricingmatrixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.availability.tourgrades.pricingmatrix.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingAvailabilityTourgradesPricingmatrix<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.tourgrades.pricingmatrix.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.availability.tourgrades.pricingmatrix.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[0]
            options: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[1]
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
  const mutationDefaults = getPostBookingAvailabilityTourgradesPricingmatrixMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBookingBookMutationKey() {
  return ['booking', '/booking/book', 'POST'] as const
}

export function getPostBookingBookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.book.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.booking.book.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.booking.book.post>[0]
      options: Parameters<typeof client.booking.book.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.book.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingBook<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.book.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.booking.book.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.booking.book.post>[0]
            options: Parameters<typeof client.booking.book.post>[1]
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
  const mutationDefaults = getPostBookingBookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBookingCalculatepriceMutationKey() {
  return ['booking', '/booking/calculateprice', 'POST'] as const
}

export function getPostBookingCalculatepriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.calculateprice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.booking.calculateprice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.booking.calculateprice.post>[0]
      options: Parameters<typeof client.booking.calculateprice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingCalculatepriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.calculateprice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingCalculateprice<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.calculateprice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.calculateprice.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.booking.calculateprice.post>[0]
            options: Parameters<typeof client.booking.calculateprice.post>[1]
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
  const mutationDefaults = getPostBookingCalculatepriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookingHotelsQueryKey(options: Parameters<typeof client.booking.hotels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/hotels', keyArgs] as const
}

export function getBookingHotelsQueryOptions(
  options: Parameters<typeof client.booking.hotels.get>[0],
) {
  return {
    queryKey: getBookingHotelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.booking.hotels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookingHotels<
  TData = Extract<Awaited<ReturnType<typeof client.booking.hotels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.booking.hotels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.booking.hotels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.booking.hotels.get>>, { error: null }>['data'],
          ReturnType<typeof getBookingHotelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.booking.hotels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookingHotelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.booking.hotels.get({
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

export function getBookingMybookingsQueryKey(
  options: Parameters<typeof client.booking.mybookings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/mybookings', keyArgs] as const
}

export function getBookingMybookingsQueryOptions(
  options: Parameters<typeof client.booking.mybookings.get>[0],
) {
  return {
    queryKey: getBookingMybookingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.booking.mybookings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookingMybookings<
  TData = Extract<
    Awaited<ReturnType<typeof client.booking.mybookings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.booking.mybookings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.mybookings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.booking.mybookings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookingMybookingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.booking.mybookings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookingMybookingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.booking.mybookings.get({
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

export function getBookingPastbookingQueryKey(
  options: Parameters<typeof client.booking.pastbooking.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/pastbooking', keyArgs] as const
}

export function getBookingPastbookingQueryOptions(
  options: Parameters<typeof client.booking.pastbooking.get>[0],
) {
  return {
    queryKey: getBookingPastbookingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.booking.pastbooking.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookingPastbooking<
  TData = Extract<
    Awaited<ReturnType<typeof client.booking.pastbooking.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.booking.pastbooking.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.pastbooking.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.booking.pastbooking.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookingPastbookingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.booking.pastbooking.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookingPastbookingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.booking.pastbooking.get({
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

export function getPostBookingPricingmatrixMutationKey() {
  return ['booking', '/booking/pricingmatrix', 'POST'] as const
}

export function getPostBookingPricingmatrixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.pricingmatrix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.booking.pricingmatrix.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.booking.pricingmatrix.post>[0]
      options: Parameters<typeof client.booking.pricingmatrix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingPricingmatrixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.pricingmatrix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingPricingmatrix<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.pricingmatrix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.pricingmatrix.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.booking.pricingmatrix.post>[0]
            options: Parameters<typeof client.booking.pricingmatrix.post>[1]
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
  const mutationDefaults = getPostBookingPricingmatrixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBookingStatusMutationKey() {
  return ['booking', '/booking/status', 'POST'] as const
}

export function getPostBookingStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.booking.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.booking.status.post>[0]
      options: Parameters<typeof client.booking.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.booking.status.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.booking.status.post>[0]
            options: Parameters<typeof client.booking.status.post>[1]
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
  const mutationDefaults = getPostBookingStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBookingStatusItemsMutationKey() {
  return ['booking', '/booking/status/items', 'POST'] as const
}

export function getPostBookingStatusItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.status.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.booking.status.items.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.booking.status.items.post>[0]
      options: Parameters<typeof client.booking.status.items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingStatusItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.booking.status.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingStatusItems<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.status.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.booking.status.items.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.booking.status.items.post>[0]
            options: Parameters<typeof client.booking.status.items.post>[1]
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
  const mutationDefaults = getPostBookingStatusItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBookingVoucherQueryKey(
  options: Parameters<typeof client.booking.voucher.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/voucher', keyArgs] as const
}

export function getBookingVoucherQueryOptions(
  options: Parameters<typeof client.booking.voucher.get>[0],
) {
  return {
    queryKey: getBookingVoucherQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.booking.voucher.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookingVoucher<
  TData = Extract<Awaited<ReturnType<typeof client.booking.voucher.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.booking.voucher.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.booking.voucher.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.booking.voucher.get>>, { error: null }>['data'],
          ReturnType<typeof getBookingVoucherQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.booking.voucher.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookingVoucherQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.booking.voucher.get({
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

export function getBookingsCancelReasonsQueryKey() {
  return ['bookings', '/bookings/cancel-reasons'] as const
}

export function getBookingsCancelReasonsQueryOptions(
  options: Parameters<(typeof client.bookings)['cancel-reasons']['get']>[0],
) {
  return {
    queryKey: getBookingsCancelReasonsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bookings['cancel-reasons'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBookingsCancelReasons<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookingsCancelReasonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.bookings)['cancel-reasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBookingsCancelReasonsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bookings['cancel-reasons'].get({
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

export function getPostBookingsBookingReferenceCancelMutationKey() {
  return ['bookings', '/bookings/{booking-reference}/cancel', 'POST'] as const
}

export function getPostBookingsBookingReferenceCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[0]
      options: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBookingsBookingReferenceCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bookings(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBookingsBookingReferenceCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[0]
            options: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[1]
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
  const mutationDefaults = getPostBookingsBookingReferenceCancelMutationOptions<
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

export function getBookingsBookingReferenceCancelQuoteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
) {
  return ['bookings', '/bookings/{booking-reference}/cancel-quote', toValue(params)] as const
}

export function getBookingsBookingReferenceCancelQuoteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
  options?: Parameters<ReturnType<typeof client.bookings>['cancel-quote']['get']>[0],
) {
  return {
    queryKey: computed(() => getBookingsBookingReferenceCancelQuoteQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bookings(toValue(params))
        ['cancel-quote'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBookingsBookingReferenceCancelQuote<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bookings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBookingsBookingReferenceCancelQuoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bookings>['cancel-quote']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBookingsBookingReferenceCancelQuoteQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bookings(toValue(params))
          ['cancel-quote'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHealthCheckQueryKey() {
  return ['health', '/health/check'] as const
}

export function getHealthCheckQueryOptions(options: Parameters<typeof client.health.check.get>[0]) {
  return {
    queryKey: getHealthCheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthCheck<
  TData = Extract<Awaited<ReturnType<typeof client.health.check.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.check.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.check.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.check.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.health.check.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthCheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.check.get({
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

export function getPostMerchantCancellationMutationKey() {
  return ['merchant', '/merchant/cancellation', 'POST'] as const
}

export function getPostMerchantCancellationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.merchant.cancellation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.merchant.cancellation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.merchant.cancellation.post>[0]
      options: Parameters<typeof client.merchant.cancellation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantCancellationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchant.cancellation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantCancellation<
  TError = Exclude<Awaited<ReturnType<typeof client.merchant.cancellation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.merchant.cancellation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.merchant.cancellation.post>[0]
            options: Parameters<typeof client.merchant.cancellation.post>[1]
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
  const mutationDefaults = getPostMerchantCancellationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductQueryKey(options: Parameters<typeof client.product.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product', '/product', keyArgs] as const
}

export function getProductQueryOptions(options: Parameters<typeof client.product.get>[0]) {
  return {
    queryKey: getProductQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.product.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProduct<
  TData = Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
          ReturnType<typeof getProductQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.product.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.product.get({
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

export function getProductPhotosQueryKey(options: Parameters<typeof client.product.photos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product', '/product/photos', keyArgs] as const
}

export function getProductPhotosQueryOptions(
  options: Parameters<typeof client.product.photos.get>[0],
) {
  return {
    queryKey: getProductPhotosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.product.photos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductPhotos<
  TData = Extract<Awaited<ReturnType<typeof client.product.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product.photos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.product.photos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.product.photos.get>>, { error: null }>['data'],
          ReturnType<typeof getProductPhotosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.product.photos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductPhotosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.product.photos.get({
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

export function getProductReviewsQueryKey(
  options: Parameters<typeof client.product.reviews.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product', '/product/reviews', keyArgs] as const
}

export function getProductReviewsQueryOptions(
  options: Parameters<typeof client.product.reviews.get>[0],
) {
  return {
    queryKey: getProductReviewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.product.reviews.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductReviews<
  TData = Extract<Awaited<ReturnType<typeof client.product.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product.reviews.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.product.reviews.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.product.reviews.get>>, { error: null }>['data'],
          ReturnType<typeof getProductReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.product.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductReviewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.product.reviews.get({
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

export function getPostSearchFreetextMutationKey() {
  return ['search', '/search/freetext', 'POST'] as const
}

export function getPostSearchFreetextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.freetext.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.freetext.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.freetext.post>[0]
      options: Parameters<typeof client.search.freetext.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchFreetextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.freetext.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchFreetext<
  TError = Exclude<Awaited<ReturnType<typeof client.search.freetext.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.freetext.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.freetext.post>[0]
            options: Parameters<typeof client.search.freetext.post>[1]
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
  const mutationDefaults = getPostSearchFreetextMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchProductsMutationKey() {
  return ['search', '/search/products', 'POST'] as const
}

export function getPostSearchProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.products.post>[0]
      options: Parameters<typeof client.search.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.search.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.products.post>[0]
            options: Parameters<typeof client.search.products.post>[1]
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
  const mutationDefaults = getPostSearchProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchProductsCodesMutationKey() {
  return ['search', '/search/products/codes', 'POST'] as const
}

export function getPostSearchProductsCodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.products.codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.products.codes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.products.codes.post>[0]
      options: Parameters<typeof client.search.products.codes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchProductsCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.products.codes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchProductsCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.search.products.codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.products.codes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.products.codes.post>[0]
            options: Parameters<typeof client.search.products.codes.post>[1]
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
  const mutationDefaults = getPostSearchProductsCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTaxonomyAttractionsMutationKey() {
  return ['taxonomy', '/taxonomy/attractions', 'POST'] as const
}

export function getPostTaxonomyAttractionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.attractions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.taxonomy.attractions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.taxonomy.attractions.post>[0]
      options: Parameters<typeof client.taxonomy.attractions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaxonomyAttractionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.taxonomy.attractions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaxonomyAttractions<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.attractions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.taxonomy.attractions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.taxonomy.attractions.post>[0]
            options: Parameters<typeof client.taxonomy.attractions.post>[1]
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
  const mutationDefaults = getPostTaxonomyAttractionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaxonomyCategoriesQueryKey(
  options: Parameters<typeof client.taxonomy.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['taxonomy', '/taxonomy/categories', keyArgs] as const
}

export function getTaxonomyCategoriesQueryOptions(
  options: Parameters<typeof client.taxonomy.categories.get>[0],
) {
  return {
    queryKey: getTaxonomyCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.taxonomy.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxonomyCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.taxonomy.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.categories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.taxonomy.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.taxonomy.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxonomyCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.taxonomy.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxonomyCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.taxonomy.categories.get({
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

export function getTaxonomyDestinationsQueryKey() {
  return ['taxonomy', '/taxonomy/destinations'] as const
}

export function getTaxonomyDestinationsQueryOptions(
  options: Parameters<typeof client.taxonomy.destinations.get>[0],
) {
  return {
    queryKey: getTaxonomyDestinationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.taxonomy.destinations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxonomyDestinations<
  TData = Extract<
    Awaited<ReturnType<typeof client.taxonomy.destinations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.destinations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.taxonomy.destinations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.taxonomy.destinations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaxonomyDestinationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.taxonomy.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxonomyDestinationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.taxonomy.destinations.get({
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
