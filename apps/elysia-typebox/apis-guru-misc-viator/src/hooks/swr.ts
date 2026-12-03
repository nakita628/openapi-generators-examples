import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAvailableProductsKey() {
  return ['available', '/available/products', 'POST'] as const
}

export function usePostAvailableProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.available.products.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.available.products.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.available.products.post>[0]
      options: Parameters<typeof client.available.products.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAvailableProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.available.products.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.available.products.post>[0]
        options: Parameters<typeof client.available.products.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.available.products.post>[0]
            options: Parameters<typeof client.available.products.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.available.products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBookingAvailabilityKey() {
  return ['booking', '/booking/availability', 'POST'] as const
}

export function usePostBookingAvailability<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.availability.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.availability.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.availability.post>[0]
      options: Parameters<typeof client.booking.availability.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.booking.availability.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.availability.post>[0]
        options: Parameters<typeof client.booking.availability.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.availability.post>[0]
            options: Parameters<typeof client.booking.availability.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.availability.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBookingAvailabilityDatesKey(
  options: Parameters<typeof client.booking.availability.dates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/availability/dates', keyArgs] as const
}

export function useGetBookingAvailabilityDates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.dates.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.booking.availability.dates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.availability.dates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingAvailabilityDatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.booking.availability.dates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.availability.dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBookingAvailabilityDates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.dates.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.booking.availability.dates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.availability.dates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingAvailabilityDatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.booking.availability.dates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.availability.dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBookingAvailabilityTourgradesKey() {
  return ['booking', '/booking/availability/tourgrades', 'POST'] as const
}

export function usePostBookingAvailabilityTourgrades<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.tourgrades.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.booking.availability.tourgrades.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.availability.tourgrades.post>[0]
      options: Parameters<typeof client.booking.availability.tourgrades.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingAvailabilityTourgradesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.booking.availability.tourgrades.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.availability.tourgrades.post>[0]
        options: Parameters<typeof client.booking.availability.tourgrades.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.availability.tourgrades.post>[0]
            options: Parameters<typeof client.booking.availability.tourgrades.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.availability.tourgrades.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBookingAvailabilityTourgradesPricingmatrixKey() {
  return ['booking', '/booking/availability/tourgrades/pricingmatrix', 'POST'] as const
}

export function usePostBookingAvailabilityTourgradesPricingmatrix<
  TError = Exclude<
    Awaited<ReturnType<typeof client.booking.availability.tourgrades.pricingmatrix.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.booking.availability.tourgrades.pricingmatrix.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[0]
      options: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingAvailabilityTourgradesPricingmatrixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.booking.availability.tourgrades.pricingmatrix.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[0]
        options: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[0]
            options: Parameters<typeof client.booking.availability.tourgrades.pricingmatrix.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.availability.tourgrades.pricingmatrix.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBookingBookKey() {
  return ['booking', '/booking/book', 'POST'] as const
}

export function usePostBookingBook<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.book.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.book.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.book.post>[0]
      options: Parameters<typeof client.booking.book.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.booking.book.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.book.post>[0]
        options: Parameters<typeof client.booking.book.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.book.post>[0]
            options: Parameters<typeof client.booking.book.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.book.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBookingCalculatepriceKey() {
  return ['booking', '/booking/calculateprice', 'POST'] as const
}

export function usePostBookingCalculateprice<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.calculateprice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.booking.calculateprice.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.calculateprice.post>[0]
      options: Parameters<typeof client.booking.calculateprice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingCalculatepriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.booking.calculateprice.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.calculateprice.post>[0]
        options: Parameters<typeof client.booking.calculateprice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.calculateprice.post>[0]
            options: Parameters<typeof client.booking.calculateprice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.calculateprice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBookingHotelsKey(options: Parameters<typeof client.booking.hotels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/hotels', keyArgs] as const
}

export function useGetBookingHotels<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.hotels.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.hotels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.hotels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingHotelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.booking.hotels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.hotels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBookingHotels<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.hotels.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.hotels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.hotels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingHotelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.booking.hotels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.hotels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBookingMybookingsKey(
  options: Parameters<typeof client.booking.mybookings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/mybookings', keyArgs] as const
}

export function useGetBookingMybookings<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.mybookings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.mybookings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.mybookings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingMybookingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.booking.mybookings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.mybookings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBookingMybookings<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.mybookings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.mybookings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.mybookings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingMybookingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.booking.mybookings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.mybookings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBookingPastbookingKey(
  options: Parameters<typeof client.booking.pastbooking.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/pastbooking', keyArgs] as const
}

export function useGetBookingPastbooking<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.pastbooking.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.pastbooking.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.pastbooking.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingPastbookingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.booking.pastbooking.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.pastbooking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBookingPastbooking<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.pastbooking.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.pastbooking.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.pastbooking.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingPastbookingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.booking.pastbooking.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.pastbooking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBookingPricingmatrixKey() {
  return ['booking', '/booking/pricingmatrix', 'POST'] as const
}

export function usePostBookingPricingmatrix<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.pricingmatrix.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.pricingmatrix.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.pricingmatrix.post>[0]
      options: Parameters<typeof client.booking.pricingmatrix.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingPricingmatrixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.booking.pricingmatrix.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.pricingmatrix.post>[0]
        options: Parameters<typeof client.booking.pricingmatrix.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.pricingmatrix.post>[0]
            options: Parameters<typeof client.booking.pricingmatrix.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.pricingmatrix.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBookingStatusKey() {
  return ['booking', '/booking/status', 'POST'] as const
}

export function usePostBookingStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.status.post>[0]
      options: Parameters<typeof client.booking.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.booking.status.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.status.post>[0]
        options: Parameters<typeof client.booking.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.status.post>[0]
            options: Parameters<typeof client.booking.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBookingStatusItemsKey() {
  return ['booking', '/booking/status/items', 'POST'] as const
}

export function usePostBookingStatusItems<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.status.items.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.status.items.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.booking.status.items.post>[0]
      options: Parameters<typeof client.booking.status.items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingStatusItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.booking.status.items.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.booking.status.items.post>[0]
        options: Parameters<typeof client.booking.status.items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.booking.status.items.post>[0]
            options: Parameters<typeof client.booking.status.items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.booking.status.items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBookingVoucherKey(options: Parameters<typeof client.booking.voucher.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['booking', '/booking/voucher', keyArgs] as const
}

export function useGetBookingVoucher<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.voucher.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.voucher.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.voucher.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingVoucherKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.booking.voucher.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.voucher.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBookingVoucher<
  TError = Exclude<Awaited<ReturnType<typeof client.booking.voucher.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.booking.voucher.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.booking.voucher.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingVoucherKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.booking.voucher.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.booking.voucher.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBookingsCancelReasonsKey() {
  return ['bookings', '/bookings/cancel-reasons'] as const
}

export function useGetBookingsCancelReasons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.bookings)['cancel-reasons']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingsCancelReasonsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bookings['cancel-reasons'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBookingsCancelReasons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.bookings)['cancel-reasons']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingsCancelReasonsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.bookings)['cancel-reasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bookings['cancel-reasons'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBookingsBookingReferenceCancelKey() {
  return ['bookings', '/bookings/{booking-reference}/cancel', 'POST'] as const
}

export function usePostBookingsBookingReferenceCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBookingsBookingReferenceCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[0]
            options: Parameters<ReturnType<typeof client.bookings>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bookings(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBookingsBookingReferenceCancelQuoteKey(
  params: Parameters<typeof client.bookings>[0],
) {
  return ['bookings', '/bookings/{booking-reference}/cancel-quote', params] as const
}

export function useGetBookingsBookingReferenceCancelQuote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bookings>['cancel-quote']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingsBookingReferenceCancelQuoteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bookings(params)['cancel-quote'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBookingsBookingReferenceCancelQuote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bookings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bookings>['cancel-quote']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBookingsBookingReferenceCancelQuoteKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bookings>['cancel-quote']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bookings(params)['cancel-quote'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthCheckKey() {
  return ['health', '/health/check'] as const
}

export function useGetHealthCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.health.check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.health.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.health.check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.health.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantCancellationKey() {
  return ['merchant', '/merchant/cancellation', 'POST'] as const
}

export function usePostMerchantCancellation<
  TError = Exclude<Awaited<ReturnType<typeof client.merchant.cancellation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.merchant.cancellation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.merchant.cancellation.post>[0]
      options: Parameters<typeof client.merchant.cancellation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.merchant.cancellation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.merchant.cancellation.post>[0]
        options: Parameters<typeof client.merchant.cancellation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.merchant.cancellation.post>[0]
            options: Parameters<typeof client.merchant.cancellation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.merchant.cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductKey(options: Parameters<typeof client.product.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product', '/product', keyArgs] as const
}

export function useGetProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.product.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.product.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.product.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.product.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.product.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.product.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductPhotosKey(options: Parameters<typeof client.product.photos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product', '/product/photos', keyArgs] as const
}

export function useGetProductPhotos<
  TError = Exclude<Awaited<ReturnType<typeof client.product.photos.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.product.photos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.product.photos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductPhotosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.product.photos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.product.photos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductPhotos<
  TError = Exclude<Awaited<ReturnType<typeof client.product.photos.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.product.photos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.product.photos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductPhotosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.product.photos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.product.photos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductReviewsKey(options: Parameters<typeof client.product.reviews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product', '/product/reviews', keyArgs] as const
}

export function useGetProductReviews<
  TError = Exclude<Awaited<ReturnType<typeof client.product.reviews.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.product.reviews.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.product.reviews.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductReviewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.product.reviews.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.product.reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductReviews<
  TError = Exclude<Awaited<ReturnType<typeof client.product.reviews.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.product.reviews.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.product.reviews.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductReviewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.product.reviews.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.product.reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSearchFreetextKey() {
  return ['search', '/search/freetext', 'POST'] as const
}

export function usePostSearchFreetext<
  TError = Exclude<Awaited<ReturnType<typeof client.search.freetext.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.freetext.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.freetext.post>[0]
      options: Parameters<typeof client.search.freetext.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchFreetextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.freetext.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.freetext.post>[0]
        options: Parameters<typeof client.search.freetext.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.freetext.post>[0]
            options: Parameters<typeof client.search.freetext.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.freetext.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchProductsKey() {
  return ['search', '/search/products', 'POST'] as const
}

export function usePostSearchProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.search.products.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.products.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.products.post>[0]
      options: Parameters<typeof client.search.products.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.products.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.products.post>[0]
        options: Parameters<typeof client.search.products.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.products.post>[0]
            options: Parameters<typeof client.search.products.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchProductsCodesKey() {
  return ['search', '/search/products/codes', 'POST'] as const
}

export function usePostSearchProductsCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.search.products.codes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.products.codes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.products.codes.post>[0]
      options: Parameters<typeof client.search.products.codes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchProductsCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.search.products.codes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.products.codes.post>[0]
        options: Parameters<typeof client.search.products.codes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.products.codes.post>[0]
            options: Parameters<typeof client.search.products.codes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.products.codes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTaxonomyAttractionsKey() {
  return ['taxonomy', '/taxonomy/attractions', 'POST'] as const
}

export function usePostTaxonomyAttractions<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.attractions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomy.attractions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.taxonomy.attractions.post>[0]
      options: Parameters<typeof client.taxonomy.attractions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaxonomyAttractionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.taxonomy.attractions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.taxonomy.attractions.post>[0]
        options: Parameters<typeof client.taxonomy.attractions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.taxonomy.attractions.post>[0]
            options: Parameters<typeof client.taxonomy.attractions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.taxonomy.attractions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaxonomyCategoriesKey(
  options: Parameters<typeof client.taxonomy.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['taxonomy', '/taxonomy/categories', keyArgs] as const
}

export function useGetTaxonomyCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.categories.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomy.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.taxonomy.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomyCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.taxonomy.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomy.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxonomyCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.categories.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomy.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.taxonomy.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomyCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.taxonomy.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomy.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTaxonomyDestinationsKey() {
  return ['taxonomy', '/taxonomy/destinations'] as const
}

export function useGetTaxonomyDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.destinations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomy.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.taxonomy.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomyDestinationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.taxonomy.destinations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomy.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxonomyDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.taxonomy.destinations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxonomy.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.taxonomy.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxonomyDestinationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.taxonomy.destinations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxonomy.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
