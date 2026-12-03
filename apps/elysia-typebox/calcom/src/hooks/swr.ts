import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2ApiKeysRefreshKey() {
  return ['v2', '/v2/api-keys/refresh', 'POST'] as const
}

export function usePostV2ApiKeysRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['api-keys']['refresh']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['api-keys']['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[0]
      options: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ApiKeysRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['api-keys']['refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[0]
        options: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[0]
            options: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['api-keys'].refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BookingsKey(options: Parameters<typeof client.v2.bookings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bookings', keyArgs] as const
}

export function useGetV2Bookings<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.bookings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Bookings<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.bookings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2BookingsKey() {
  return ['v2', '/v2/bookings', 'POST'] as const
}

export function usePostV2Bookings<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.bookings.post>[0]
      options: Parameters<typeof client.v2.bookings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.bookings.post>[0]
        options: Parameters<typeof client.v2.bookings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.bookings.post>[0]
            options: Parameters<typeof client.v2.bookings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BookingsBySeatSeatUidKey(
  params: Parameters<(typeof client.v2.bookings)['by-seat']>[0],
) {
  return ['v2', '/v2/bookings/by-seat/{seatUid}', params] as const
}

export function useGetV2BookingsBySeatSeatUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['by-seat']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBySeatSeatUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings['by-seat'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBySeatSeatUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['by-seat']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBySeatSeatUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings['by-seat'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidKey(params: Parameters<typeof client.v2.bookings>[0]) {
  return ['v2', '/v2/bookings/{bookingUid}', params] as const
}

export function useGetV2BookingsBookingUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidRecordingsKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/recordings', params] as const
}

export function useGetV2BookingsBookingUidRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidRecordingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUidRecordings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['recordings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidRecordingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidTranscriptsKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/transcripts', params] as const
}

export function useGetV2BookingsBookingUidTranscripts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['transcripts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidTranscriptsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).transcripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUidTranscripts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['transcripts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidTranscriptsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).transcripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidRescheduleKey() {
  return ['v2', '/v2/bookings/{bookingUid}/reschedule', 'POST'] as const
}

export function usePostV2BookingsBookingUidReschedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reschedule']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reschedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidRescheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reschedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .bookings(params)
          .reschedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidCancelKey() {
  return ['v2', '/v2/bookings/{bookingUid}/cancel', 'POST'] as const
}

export function usePostV2BookingsBookingUidCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidMarkAbsentKey() {
  return ['v2', '/v2/bookings/{bookingUid}/mark-absent', 'POST'] as const
}

export function usePostV2BookingsBookingUidMarkAbsent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidMarkAbsentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .bookings(params)
          ['mark-absent'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidReassignKey() {
  return ['v2', '/v2/bookings/{bookingUid}/reassign', 'POST'] as const
}

export function usePostV2BookingsBookingUidReassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidReassignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .bookings(params)
          .reassign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidReassignUserIdKey() {
  return ['v2', '/v2/bookings/{bookingUid}/reassign/{userId}', 'POST'] as const
}

export function usePostV2BookingsBookingUidReassignUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['reassign']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidReassignUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .bookings(params)
          .reassign(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidConfirmKey() {
  return ['v2', '/v2/bookings/{bookingUid}/confirm', 'POST'] as const
}

export function usePostV2BookingsBookingUidConfirm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['confirm']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings(params).confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidDeclineKey() {
  return ['v2', '/v2/bookings/{bookingUid}/decline', 'POST'] as const
}

export function usePostV2BookingsBookingUidDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['decline']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['decline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidDeclineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['decline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings(params).decline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidCalendarLinksKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/calendar-links', params] as const
}

export function useGetV2BookingsBookingUidCalendarLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidCalendarLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .bookings(params)
          ['calendar-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUidCalendarLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidCalendarLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .bookings(params)
          ['calendar-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidReferencesKey(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['references']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bookings/{bookingUid}/references', params, keyArgs] as const
}

export function useGetV2BookingsBookingUidReferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['references']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidReferencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).references.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUidReferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['references']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidReferencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).references.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidConferencingSessionsKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/conferencing-sessions', params] as const
}

export function useGetV2BookingsBookingUidConferencingSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidConferencingSessionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .bookings(params)
          ['conferencing-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUidConferencingSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidConferencingSessionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .bookings(params)
          ['conferencing-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2BookingsBookingUidLocationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/location', 'PATCH'] as const
}

export function usePatchV2BookingsBookingUidLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['location']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['location']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2BookingsBookingUidLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['location']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .bookings(params)
          .location.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidAttendeesKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/attendees', params] as const
}

export function useGetV2BookingsBookingUidAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidAttendeesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).attendees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUidAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidAttendeesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.bookings(params).attendees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidAttendeesKey() {
  return ['v2', '/v2/bookings/{bookingUid}/attendees', 'POST'] as const
}

export function usePostV2BookingsBookingUidAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidAttendeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .bookings(params)
          .attendees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BookingsBookingUidAttendeesAttendeeIdKey(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/attendees/{attendeeId}', params, params2] as const
}

export function useGetV2BookingsBookingUidAttendeesAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidAttendeesAttendeeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .bookings(params)
          .attendees(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BookingsBookingUidAttendeesAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BookingsBookingUidAttendeesAttendeeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .bookings(params)
          .attendees(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2BookingsBookingUidAttendeesAttendeeIdKey() {
  return ['v2', '/v2/bookings/{bookingUid}/attendees/{attendeeId}', 'DELETE'] as const
}

export function useDeleteV2BookingsBookingUidAttendeesAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2BookingsBookingUidAttendeesAttendeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .bookings(params)
          .attendees(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BookingsBookingUidGuestsKey() {
  return ['v2', '/v2/bookings/{bookingUid}/guests', 'POST'] as const
}

export function usePostV2BookingsBookingUidGuests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['guests']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['guests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BookingsBookingUidGuestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['guests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.bookings(params).guests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CalendarsConnectionsKey() {
  return ['v2', '/v2/calendars/connections'] as const
}

export function useGetV2CalendarsConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.connections.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.calendars.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.connections.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.calendars.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CalendarsConnectionsConnectionIdEventsKey(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/connections/{connectionId}/events', params, keyArgs] as const
}

export function useGetV2CalendarsConnectionsConnectionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsConnectionIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsConnectionsConnectionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsConnectionIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CalendarsConnectionsConnectionIdEventsKey() {
  return ['v2', '/v2/calendars/connections/{connectionId}/events', 'POST'] as const
}

export function usePostV2CalendarsConnectionsConnectionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CalendarsConnectionsConnectionIdEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.calendars.connections>['events']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.calendars.connections>['events']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CalendarsConnectionsConnectionIdEventsEventIdKey(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/calendars/connections/{connectionId}/events/{eventId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2CalendarsConnectionsConnectionIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsConnectionIdEventsEventIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsConnectionsConnectionIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsConnectionIdEventsEventIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2CalendarsConnectionsConnectionIdEventsEventIdKey() {
  return ['v2', '/v2/calendars/connections/{connectionId}/events/{eventId}', 'DELETE'] as const
}

export function useDeleteV2CalendarsConnectionsConnectionIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CalendarsConnectionsConnectionIdEventsEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .events(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2CalendarsConnectionsConnectionIdEventsEventIdKey() {
  return ['v2', '/v2/calendars/connections/{connectionId}/events/{eventId}', 'PATCH'] as const
}

export function usePatchV2CalendarsConnectionsConnectionIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CalendarsConnectionsConnectionIdEventsEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .events(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CalendarsConnectionsConnectionIdFreebusyKey(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/connections/{connectionId}/freebusy', params, keyArgs] as const
}

export function useGetV2CalendarsConnectionsConnectionIdFreebusy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsConnectionIdFreebusyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .freebusy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsConnectionsConnectionIdFreebusy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsConnectionsConnectionIdFreebusyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars
          .connections(params)
          .freebusy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CalendarsCalendarEventsEventUidKey(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
) {
  return ['v2', '/v2/calendars/{calendar}/events/{eventUid}', params, params2] as const
}

export function useGetV2CalendarsCalendarEventsEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarEventsEventUidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).events(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsCalendarEventsEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarEventsEventUidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).events(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2CalendarsCalendarEventsEventUidKey() {
  return ['v2', '/v2/calendars/{calendar}/events/{eventUid}', 'DELETE'] as const
}

export function useDeleteV2CalendarsCalendarEventsEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CalendarsCalendarEventsEventUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .calendars(params)
          .events(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2CalendarsCalendarEventsEventUidKey() {
  return ['v2', '/v2/calendars/{calendar}/events/{eventUid}', 'PATCH'] as const
}

export function usePatchV2CalendarsCalendarEventsEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CalendarsCalendarEventsEventUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .calendars(params)
          .events(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CalendarsCalendarEventEventUidKey(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
) {
  return ['v2', '/v2/calendars/{calendar}/event/{eventUid}', params, params2] as const
}

export function useGetV2CalendarsCalendarEventEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarEventEventUidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).event(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsCalendarEventEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarEventEventUidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).event(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2CalendarsCalendarEventEventUidKey() {
  return ['v2', '/v2/calendars/{calendar}/event/{eventUid}', 'PATCH'] as const
}

export function usePatchV2CalendarsCalendarEventEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CalendarsCalendarEventEventUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .calendars(params)
          .event(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CalendarsCalendarEventsKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/events', params, keyArgs] as const
}

export function useGetV2CalendarsCalendarEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsCalendarEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CalendarsCalendarEventsKey() {
  return ['v2', '/v2/calendars/{calendar}/events', 'POST'] as const
}

export function usePostV2CalendarsCalendarEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CalendarsCalendarEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.calendars(params).events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CalendarsCalendarFreebusyKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['freebusy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/freebusy', params, keyArgs] as const
}

export function useGetV2CalendarsCalendarFreebusy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['freebusy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarFreebusyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).freebusy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsCalendarFreebusy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['freebusy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarFreebusyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).freebusy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CalendarsIcsFeedSaveKey() {
  return ['v2', '/v2/calendars/ics-feed/save', 'POST'] as const
}

export function usePostV2CalendarsIcsFeedSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['save']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['save']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[0]
      options: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CalendarsIcsFeedSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['save']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[0]
        options: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[0]
            options: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.calendars['ics-feed'].save.post(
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

export function getGetV2CalendarsIcsFeedCheckKey() {
  return ['v2', '/v2/calendars/ics-feed/check'] as const
}

export function useGetV2CalendarsIcsFeedCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.calendars)['ics-feed']['check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsIcsFeedCheckKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars['ics-feed'].check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsIcsFeedCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.calendars)['ics-feed']['check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsIcsFeedCheckKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars['ics-feed'].check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CalendarsBusyTimesKey(
  options: Parameters<(typeof client.v2.calendars)['busy-times']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/busy-times', keyArgs] as const
}

export function useGetV2CalendarsBusyTimes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.calendars)['busy-times']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsBusyTimesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars['busy-times'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsBusyTimes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.calendars)['busy-times']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsBusyTimesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars['busy-times'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CalendarsKey() {
  return ['v2', '/v2/calendars'] as const
}

export function useGetV2Calendars<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.calendars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2CalendarsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Calendars<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.calendars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2CalendarsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CalendarsCalendarConnectKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['connect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/connect', params, keyArgs] as const
}

export function useGetV2CalendarsCalendarConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['connect']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarConnectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).connect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsCalendarConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['connect']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarConnectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).connect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CalendarsCalendarSaveKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['save']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/save', params, keyArgs] as const
}

export function useGetV2CalendarsCalendarSave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['save']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarSaveKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).save.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsCalendarSave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['save']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarSaveKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).save.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CalendarsCalendarCredentialsKey() {
  return ['v2', '/v2/calendars/{calendar}/credentials', 'POST'] as const
}

export function usePostV2CalendarsCalendarCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['credentials']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CalendarsCalendarCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .calendars(params)
          .credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CalendarsCalendarCheckKey(
  params: Parameters<typeof client.v2.calendars>[0],
) {
  return ['v2', '/v2/calendars/{calendar}/check', params] as const
}

export function useGetV2CalendarsCalendarCheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['check']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarCheckKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CalendarsCalendarCheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.calendars>['check']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CalendarsCalendarCheckKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.calendars(params).check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CalendarsCalendarDisconnectKey() {
  return ['v2', '/v2/calendars/{calendar}/disconnect', 'POST'] as const
}

export function usePostV2CalendarsCalendarDisconnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['disconnect']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['disconnect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CalendarsCalendarDisconnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['disconnect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .calendars(params)
          .disconnect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ConferencingAppConnectKey() {
  return ['v2', '/v2/conferencing/{app}/connect', 'POST'] as const
}

export function usePostV2ConferencingAppConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['connect']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['connect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ConferencingAppConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['connect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .conferencing(params)
          .connect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ConferencingAppOauthAuthUrlKey(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/conferencing/{app}/oauth/auth-url', params, keyArgs] as const
}

export function useGetV2ConferencingAppOauthAuthUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ConferencingAppOauthAuthUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .conferencing(params)
          .oauth['auth-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ConferencingAppOauthAuthUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ConferencingAppOauthAuthUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .conferencing(params)
          .oauth['auth-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ConferencingAppOauthCallbackKey(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/conferencing/{app}/oauth/callback', params, keyArgs] as const
}

export function useGetV2ConferencingAppOauthCallback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ConferencingAppOauthCallbackKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .conferencing(params)
          .oauth.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ConferencingAppOauthCallback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ConferencingAppOauthCallbackKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .conferencing(params)
          .oauth.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ConferencingKey() {
  return ['v2', '/v2/conferencing'] as const
}

export function useGetV2Conferencing<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.conferencing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ConferencingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.conferencing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Conferencing<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.conferencing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ConferencingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.conferencing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ConferencingAppDefaultKey() {
  return ['v2', '/v2/conferencing/{app}/default', 'POST'] as const
}

export function usePostV2ConferencingAppDefault<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['default']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['default']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ConferencingAppDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['default']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .conferencing(params)
          .default.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ConferencingDefaultKey() {
  return ['v2', '/v2/conferencing/default'] as const
}

export function useGetV2ConferencingDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.default.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.conferencing.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ConferencingDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.conferencing.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ConferencingDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.default.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.conferencing.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ConferencingDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.conferencing.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ConferencingAppDisconnectKey() {
  return ['v2', '/v2/conferencing/{app}/disconnect', 'DELETE'] as const
}

export function useDeleteV2ConferencingAppDisconnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ConferencingAppDisconnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.v2.conferencing>['disconnect']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .conferencing(params)
          .disconnect.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2OauthClientsClientIdUsersKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/oauth-clients/{clientId}/users', params, keyArgs] as const
}

export function useGetV2OauthClientsClientIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OauthClientsClientIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2OauthClientsClientIdUsersKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users', 'POST'] as const
}

export function usePostV2OauthClientsClientIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthClientsClientIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params).users.post(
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

export function getGetV2OauthClientsClientIdUsersUserIdKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
) {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}', params, params2] as const
}

export function useGetV2OauthClientsClientIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OauthClientsClientIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2OauthClientsClientIdUsersUserIdKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}', 'DELETE'] as const
}

export function useDeleteV2OauthClientsClientIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2OauthClientsClientIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2OauthClientsClientIdUsersUserIdKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}', 'PATCH'] as const
}

export function usePatchV2OauthClientsClientIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2OauthClientsClientIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .users(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OauthClientsClientIdUsersUserIdForceRefreshKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}/force-refresh', 'POST'] as const
}

export function usePostV2OauthClientsClientIdUsersUserIdForceRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['oauth-clients']>['users']
        >['force-refresh']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['oauth-clients']>['users']
            >['force-refresh']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['oauth-clients']>['users']
          >['force-refresh']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['oauth-clients']>['users']
          >['force-refresh']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthClientsClientIdUsersUserIdForceRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['oauth-clients']>['users']
            >['force-refresh']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['oauth-clients']>['users']
          >['force-refresh']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['oauth-clients']>['users']
          >['force-refresh']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['oauth-clients']>['users']
              >['force-refresh']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['oauth-clients']>['users']
              >['force-refresh']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .users(params2)
          ['force-refresh'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OauthClientIdRefreshKey() {
  return ['v2', '/v2/oauth/{clientId}/refresh', 'POST'] as const
}

export function usePostV2OauthClientIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.oauth>['refresh']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.oauth>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.oauth>['refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthClientIdRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.oauth>['refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.oauth(params).refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2OauthClientsClientIdWebhooksKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks', params, keyArgs] as const
}

export function useGetV2OauthClientsClientIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OauthClientsClientIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2OauthClientsClientIdWebhooksKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks', 'POST'] as const
}

export function usePostV2OauthClientsClientIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthClientsClientIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params).webhooks.post(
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

export function getDeleteV2OauthClientsClientIdWebhooksKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks', 'DELETE'] as const
}

export function useDeleteV2OauthClientsClientIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2OauthClientsClientIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params).webhooks.delete(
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

export function getGetV2OauthClientsClientIdWebhooksWebhookIdKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
) {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks/{webhookId}', params, params2] as const
}

export function useGetV2OauthClientsClientIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .webhooks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OauthClientsClientIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .webhooks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2OauthClientsClientIdWebhooksWebhookIdKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteV2OauthClientsClientIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2OauthClientsClientIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2OauthClientsClientIdWebhooksWebhookIdKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function usePatchV2OauthClientsClientIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2OauthClientsClientIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params)
          .webhooks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2OauthClientsKey() {
  return ['v2', '/v2/oauth-clients'] as const
}

export function useGetV2OauthClients<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['oauth-clients']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2OauthClientsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OauthClients<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['oauth-clients']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2OauthClientsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2OauthClientsKey() {
  return ['v2', '/v2/oauth-clients', 'POST'] as const
}

export function usePostV2OauthClients<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['oauth-clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['oauth-clients']['post']>[0]
      options: Parameters<(typeof client.v2)['oauth-clients']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['oauth-clients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['oauth-clients']['post']>[0]
        options: Parameters<(typeof client.v2)['oauth-clients']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['oauth-clients']['post']>[0]
            options: Parameters<(typeof client.v2)['oauth-clients']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2OauthClientsClientIdKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
) {
  return ['v2', '/v2/oauth-clients/{clientId}', params] as const
}

export function useGetV2OauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2OauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2OauthClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['oauth-clients'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2OauthClientsClientIdKey() {
  return ['v2', '/v2/oauth-clients/{clientId}', 'DELETE'] as const
}

export function useDeleteV2OauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2OauthClientsClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params).delete(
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

export function getPatchV2OauthClientsClientIdKey() {
  return ['v2', '/v2/oauth-clients/{clientId}', 'PATCH'] as const
}

export function usePatchV2OauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2OauthClientsClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['oauth-clients'](params).patch(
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

export function getPutV2DestinationCalendarsKey() {
  return ['v2', '/v2/destination-calendars', 'PUT'] as const
}

export function usePutV2DestinationCalendars<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['destination-calendars']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['destination-calendars']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['destination-calendars']['put']>[0]
      options: Parameters<(typeof client.v2)['destination-calendars']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2DestinationCalendarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['destination-calendars']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['destination-calendars']['put']>[0]
        options: Parameters<(typeof client.v2)['destination-calendars']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['destination-calendars']['put']>[0]
            options: Parameters<(typeof client.v2)['destination-calendars']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['destination-calendars'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EventTypesKey(
  options: Parameters<(typeof client.v2)['event-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/event-types', keyArgs] as const
}

export function useGetV2EventTypes<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['event-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EventTypes<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['event-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EventTypesKey() {
  return ['v2', '/v2/event-types', 'POST'] as const
}

export function usePostV2EventTypes<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['event-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['event-types']['post']>[0]
      options: Parameters<(typeof client.v2)['event-types']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EventTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['event-types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['event-types']['post']>[0]
        options: Parameters<(typeof client.v2)['event-types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['event-types']['post']>[0]
            options: Parameters<(typeof client.v2)['event-types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EventTypesEventTypeIdKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
) {
  return ['v2', '/v2/event-types/{eventTypeId}', params] as const
}

export function useGetV2EventTypesEventTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EventTypesEventTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2EventTypesEventTypeIdKey() {
  return ['v2', '/v2/event-types/{eventTypeId}', 'DELETE'] as const
}

export function useDeleteV2EventTypesEventTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EventTypesEventTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2EventTypesEventTypeIdKey() {
  return ['v2', '/v2/event-types/{eventTypeId}', 'PATCH'] as const
}

export function usePatchV2EventTypesEventTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2EventTypesEventTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EventTypesEventTypeIdWebhooksKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks', params, keyArgs] as const
}

export function useGetV2EventTypesEventTypeIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'](params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EventTypesEventTypeIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'](params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EventTypesEventTypeIdWebhooksKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks', 'POST'] as const
}

export function usePostV2EventTypesEventTypeIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EventTypesEventTypeIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params).webhooks.post(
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

export function getDeleteV2EventTypesEventTypeIdWebhooksKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks', 'DELETE'] as const
}

export function useDeleteV2EventTypesEventTypeIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EventTypesEventTypeIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params).webhooks.delete(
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

export function getGetV2EventTypesEventTypeIdWebhooksWebhookIdKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
) {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks/{webhookId}', params, params2] as const
}

export function useGetV2EventTypesEventTypeIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'](params)
          .webhooks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EventTypesEventTypeIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['event-types'](params)
          .webhooks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2EventTypesEventTypeIdWebhooksWebhookIdKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteV2EventTypesEventTypeIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EventTypesEventTypeIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2EventTypesEventTypeIdWebhooksWebhookIdKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function usePatchV2EventTypesEventTypeIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2EventTypesEventTypeIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params)
          .webhooks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EventTypesEventTypeIdPrivateLinksKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
) {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links', params] as const
}

export function useGetV2EventTypesEventTypeIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdPrivateLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['event-types'](params)['private-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EventTypesEventTypeIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EventTypesEventTypeIdPrivateLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['event-types'](params)['private-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EventTypesEventTypeIdPrivateLinksKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links', 'POST'] as const
}

export function usePostV2EventTypesEventTypeIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['event-types']>['private-links']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EventTypesEventTypeIdPrivateLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['event-types']>['private-links']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v2)['event-types']>['private-links']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['event-types']>['private-links']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params)['private-links'].post(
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

export function getDeleteV2EventTypesEventTypeIdPrivateLinksLinkIdKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links/{linkId}', 'DELETE'] as const
}

export function useDeleteV2EventTypesEventTypeIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EventTypesEventTypeIdPrivateLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params)
          ['private-links'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2EventTypesEventTypeIdPrivateLinksLinkIdKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links/{linkId}', 'PATCH'] as const
}

export function usePatchV2EventTypesEventTypeIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2EventTypesEventTypeIdPrivateLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['event-types'](params)
          ['private-links'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2MeKey() {
  return ['v2', '/v2/me'] as const
}

export function useGetV2Me<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetV2MeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Me<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetV2MeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2MeKey() {
  return ['v2', '/v2/me', 'PATCH'] as const
}

export function usePatchV2Me<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.me.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.me.patch>[0]
      options: Parameters<typeof client.v2.me.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2MeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.me.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.me.patch>[0]
        options: Parameters<typeof client.v2.me.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.me.patch>[0]
            options: Parameters<typeof client.v2.me.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.me.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AuthOauth2ClientsClientIdKey(
  params: Parameters<typeof client.v2.auth.oauth2.clients>[0],
) {
  return ['v2', '/v2/auth/oauth2/clients/{clientId}', params] as const
}

export function useGetV2AuthOauth2ClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth.oauth2.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthOauth2ClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth.oauth2.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AuthOauth2ClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth.oauth2.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AuthOauth2ClientsClientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.auth.oauth2.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AuthOauth2TokenKey() {
  return ['v2', '/v2/auth/oauth2/token', 'POST'] as const
}

export function usePostV2AuthOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth.oauth2.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.auth.oauth2.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.auth.oauth2.token.post>[0]
      options?: Parameters<typeof client.v2.auth.oauth2.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AuthOauth2TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.auth.oauth2.token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.auth.oauth2.token.post>[0]
        options?: Parameters<typeof client.v2.auth.oauth2.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.auth.oauth2.token.post>[0]
            options?: Parameters<typeof client.v2.auth.oauth2.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.auth.oauth2.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SchedulesKey() {
  return ['v2', '/v2/schedules'] as const
}

export function useGetV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SchedulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SchedulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SchedulesKey() {
  return ['v2', '/v2/schedules', 'POST'] as const
}

export function usePostV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.schedules.post>[0]
      options: Parameters<typeof client.v2.schedules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.schedules.post>[0]
        options: Parameters<typeof client.v2.schedules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.schedules.post>[0]
            options: Parameters<typeof client.v2.schedules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SchedulesDefaultKey() {
  return ['v2', '/v2/schedules/default'] as const
}

export function useGetV2SchedulesDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.default.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.schedules.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SchedulesDefaultKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.default.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SchedulesDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.default.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.default.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.schedules.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SchedulesDefaultKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.default.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2SchedulesScheduleIdKey(params: Parameters<typeof client.v2.schedules>[0]) {
  return ['v2', '/v2/schedules/{scheduleId}', params] as const
}

export function useGetV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SchedulesScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SchedulesScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2SchedulesScheduleIdKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'DELETE'] as const
}

export function useDeleteV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2SchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.schedules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2SchedulesScheduleIdKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'PATCH'] as const
}

export function usePatchV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2SchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[0]
            options: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.schedules(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SelectedCalendarsKey() {
  return ['v2', '/v2/selected-calendars', 'POST'] as const
}

export function usePostV2SelectedCalendars<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['selected-calendars']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['selected-calendars']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['selected-calendars']['post']>[0]
      options: Parameters<(typeof client.v2)['selected-calendars']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SelectedCalendarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['selected-calendars']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['selected-calendars']['post']>[0]
        options: Parameters<(typeof client.v2)['selected-calendars']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['selected-calendars']['post']>[0]
            options: Parameters<(typeof client.v2)['selected-calendars']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['selected-calendars'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2SelectedCalendarsKey() {
  return ['v2', '/v2/selected-calendars', 'DELETE'] as const
}

export function useDeleteV2SelectedCalendars<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['selected-calendars']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['selected-calendars']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v2)['selected-calendars']['delete']>[0]
      options: Parameters<(typeof client.v2)['selected-calendars']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2SelectedCalendarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['selected-calendars']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v2)['selected-calendars']['delete']>[0]
        options: Parameters<(typeof client.v2)['selected-calendars']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v2)['selected-calendars']['delete']>[0]
            options: Parameters<(typeof client.v2)['selected-calendars']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['selected-calendars'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SlotsKey(options: Parameters<typeof client.v2.slots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/slots', keyArgs] as const
}

export function useGetV2Slots<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.slots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SlotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.slots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Slots<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.slots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SlotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.slots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SlotsReservationsKey() {
  return ['v2', '/v2/slots/reservations', 'POST'] as const
}

export function usePostV2SlotsReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.reservations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.slots.reservations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.slots.reservations.post>[0]
      options: Parameters<typeof client.v2.slots.reservations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SlotsReservationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.slots.reservations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.slots.reservations.post>[0]
        options: Parameters<typeof client.v2.slots.reservations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.slots.reservations.post>[0]
            options: Parameters<typeof client.v2.slots.reservations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.slots.reservations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SlotsReservationsUidKey(
  params: Parameters<typeof client.v2.slots.reservations>[0],
) {
  return ['v2', '/v2/slots/reservations/{uid}', params] as const
}

export function useGetV2SlotsReservationsUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.slots.reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SlotsReservationsUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.slots.reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SlotsReservationsUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.slots.reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SlotsReservationsUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.slots.reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2SlotsReservationsUidKey() {
  return ['v2', '/v2/slots/reservations/{uid}', 'DELETE'] as const
}

export function useDeleteV2SlotsReservationsUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2SlotsReservationsUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.slots
          .reservations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2SlotsReservationsUidKey() {
  return ['v2', '/v2/slots/reservations/{uid}', 'PATCH'] as const
}

export function usePatchV2SlotsReservationsUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2SlotsReservationsUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[0]
            options: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.slots
          .reservations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2StripeConnectKey() {
  return ['v2', '/v2/stripe/connect'] as const
}

export function useGetV2StripeConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.stripe.connect.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2StripeConnectKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.stripe.connect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2StripeConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.stripe.connect.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2StripeConnectKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.stripe.connect.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2StripeSaveKey(options: Parameters<typeof client.v2.stripe.save.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stripe/save', keyArgs] as const
}

export function useGetV2StripeSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.save.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.stripe.save.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2StripeSaveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.stripe.save.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2StripeSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.save.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.stripe.save.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2StripeSaveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.stripe.save.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2StripeCheckKey() {
  return ['v2', '/v2/stripe/check'] as const
}

export function useGetV2StripeCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.stripe.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2StripeCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.stripe.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2StripeCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.stripe.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2StripeCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.stripe.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2VerifiedResourcesEmailsVerificationCodeRequestKey() {
  return ['v2', '/v2/verified-resources/emails/verification-code/request', 'POST'] as const
}

export function usePostV2VerifiedResourcesEmailsVerificationCodeRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VerifiedResourcesEmailsVerificationCodeRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
        >[0]
        options: Parameters<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
            >[0]
            options: Parameters<
              (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['verified-resources'].emails[
          'verification-code'
        ].request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VerifiedResourcesPhonesVerificationCodeRequestKey() {
  return ['v2', '/v2/verified-resources/phones/verification-code/request', 'POST'] as const
}

export function usePostV2VerifiedResourcesPhonesVerificationCodeRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VerifiedResourcesPhonesVerificationCodeRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
        >[0]
        options: Parameters<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
            >[0]
            options: Parameters<
              (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['verified-resources'].phones[
          'verification-code'
        ].request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VerifiedResourcesEmailsVerificationCodeVerifyKey() {
  return ['v2', '/v2/verified-resources/emails/verification-code/verify', 'POST'] as const
}

export function usePostV2VerifiedResourcesEmailsVerificationCodeVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VerifiedResourcesEmailsVerificationCodeVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
        >[0]
        options: Parameters<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
            >[0]
            options: Parameters<
              (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['verified-resources'].emails[
          'verification-code'
        ].verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VerifiedResourcesPhonesVerificationCodeVerifyKey() {
  return ['v2', '/v2/verified-resources/phones/verification-code/verify', 'POST'] as const
}

export function usePostV2VerifiedResourcesPhonesVerificationCodeVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VerifiedResourcesPhonesVerificationCodeVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
        >[0]
        options: Parameters<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
            >[0]
            options: Parameters<
              (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['verified-resources'].phones[
          'verification-code'
        ].verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VerifiedResourcesEmailsKey(
  options: Parameters<(typeof client.v2)['verified-resources']['emails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/verified-resources/emails', keyArgs] as const
}

export function useGetV2VerifiedResourcesEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['verified-resources']['emails']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources'].emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VerifiedResourcesEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['verified-resources']['emails']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources'].emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2VerifiedResourcesPhonesKey(
  options: Parameters<(typeof client.v2)['verified-resources']['phones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/verified-resources/phones', keyArgs] as const
}

export function useGetV2VerifiedResourcesPhones<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['verified-resources']['phones']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesPhonesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources'].phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VerifiedResourcesPhones<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2)['verified-resources']['phones']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesPhonesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources'].phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2VerifiedResourcesEmailsIdKey(
  params: Parameters<(typeof client.v2)['verified-resources']['emails']>[0],
) {
  return ['v2', '/v2/verified-resources/emails/{id}', params] as const
}

export function useGetV2VerifiedResourcesEmailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['emails']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesEmailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources']
          .emails(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VerifiedResourcesEmailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['emails']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesEmailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources']
          .emails(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2VerifiedResourcesPhonesIdKey(
  params: Parameters<(typeof client.v2)['verified-resources']['phones']>[0],
) {
  return ['v2', '/v2/verified-resources/phones/{id}', params] as const
}

export function useGetV2VerifiedResourcesPhonesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['phones']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesPhonesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources']
          .phones(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VerifiedResourcesPhonesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['phones']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VerifiedResourcesPhonesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['verified-resources']
          .phones(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2WebhooksKey(options: Parameters<typeof client.v2.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/webhooks', keyArgs] as const
}

export function useGetV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2WebhooksKey() {
  return ['v2', '/v2/webhooks', 'POST'] as const
}

export function usePostV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.webhooks.post>[0]
      options: Parameters<typeof client.v2.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.webhooks.post>[0]
        options: Parameters<typeof client.v2.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.webhooks.post>[0]
            options: Parameters<typeof client.v2.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2WebhooksWebhookIdKey(params: Parameters<typeof client.v2.webhooks>[0]) {
  return ['v2', '/v2/webhooks/{webhookId}', params] as const
}

export function useGetV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2WebhooksWebhookIdKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2WebhooksWebhookIdKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'PATCH'] as const
}

export function usePatchV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2WebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[0]
        options: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[0]
            options: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.webhooks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
