import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2ApiKeysRefreshMutationKey() {
  return ['v2', '/v2/api-keys/refresh', 'POST'] as const
}

export function getPostV2ApiKeysRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['api-keys']['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['api-keys']['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[0]
      options: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApiKeysRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['api-keys'].refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApiKeysRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['api-keys']['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['api-keys']['refresh']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[0]
          options: Parameters<(typeof client.v2)['api-keys']['refresh']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApiKeysRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BookingsQueryKey(options: Parameters<typeof client.v2.bookings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bookings', keyArgs] as const
}

export function getV2BookingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.get>>['error'], null>,
>(options: Parameters<typeof client.v2.bookings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsQueryKey>
  >({
    queryKey: getV2BookingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.bookings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Bookings<
  TData = Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.bookings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2BookingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Bookings<
  TData = Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.bookings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.bookings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2BookingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2BookingsMutationKey() {
  return ['v2', '/v2/bookings', 'POST'] as const
}

export function getPostV2BookingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.bookings.post>[0]
      options: Parameters<typeof client.v2.bookings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Bookings<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.bookings.post>[0]
          options: Parameters<typeof client.v2.bookings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BookingsBySeatSeatUidQueryKey(
  params: Parameters<(typeof client.v2.bookings)['by-seat']>[0],
) {
  return ['v2', '/v2/bookings/by-seat/{seatUid}', params] as const
}

export function getV2BookingsBySeatSeatUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['by-seat']>[0],
  options: Parameters<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBySeatSeatUidQueryKey>
  >({
    queryKey: getV2BookingsBySeatSeatUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.bookings['by-seat'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBySeatSeatUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['by-seat']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBySeatSeatUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBySeatSeatUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBySeatSeatUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['by-seat']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBySeatSeatUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2.bookings)['by-seat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBySeatSeatUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsBookingUidQueryKey(params: Parameters<typeof client.v2.bookings>[0]) {
  return ['v2', '/v2/bookings/{bookingUid}', params] as const
}

export function getV2BookingsBookingUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidQueryKey>
  >({
    queryKey: getV2BookingsBookingUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsBookingUidRecordingsQueryKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/recordings', params] as const
}

export function getV2BookingsBookingUidRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['recordings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidRecordingsQueryKey>
  >({
    queryKey: getV2BookingsBookingUidRecordingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .recordings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUidRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidRecordingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUidRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['recordings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidRecordingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidRecordingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsBookingUidTranscriptsQueryKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/transcripts', params] as const
}

export function getV2BookingsBookingUidTranscriptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['transcripts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidTranscriptsQueryKey>
  >({
    queryKey: getV2BookingsBookingUidTranscriptsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .transcripts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUidTranscripts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidTranscriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['transcripts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidTranscriptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUidTranscripts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['transcripts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidTranscriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['transcripts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidTranscriptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2BookingsBookingUidRescheduleMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/reschedule', 'POST'] as const
}

export function getPostV2BookingsBookingUidRescheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reschedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reschedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidRescheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).reschedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidReschedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reschedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reschedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['reschedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidRescheduleMutationOptions<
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

export function getPostV2BookingsBookingUidCancelMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/cancel', 'POST'] as const
}

export function getPostV2BookingsBookingUidCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidCancelMutationOptions<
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

export function getPostV2BookingsBookingUidMarkAbsentMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/mark-absent', 'POST'] as const
}

export function getPostV2BookingsBookingUidMarkAbsentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidMarkAbsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params)['mark-absent'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidMarkAbsent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['mark-absent']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidMarkAbsentMutationOptions<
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

export function getPostV2BookingsBookingUidReassignMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/reassign', 'POST'] as const
}

export function getPostV2BookingsBookingUidReassignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidReassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).reassign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidReassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['reassign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidReassignMutationOptions<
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

export function getPostV2BookingsBookingUidReassignUserIdMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/reassign/{userId}', 'POST'] as const
}

export function getPostV2BookingsBookingUidReassignUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['reassign']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidReassignUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).reassign(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidReassignUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['reassign']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.bookings>['reassign']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidReassignUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2BookingsBookingUidConfirmMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/confirm', 'POST'] as const
}

export function getPostV2BookingsBookingUidConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidConfirm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['confirm']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['confirm']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidConfirmMutationOptions<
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

export function getPostV2BookingsBookingUidDeclineMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/decline', 'POST'] as const
}

export function getPostV2BookingsBookingUidDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['decline']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['decline']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidDeclineMutationOptions<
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

export function getV2BookingsBookingUidCalendarLinksQueryKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/calendar-links', params] as const
}

export function getV2BookingsBookingUidCalendarLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidCalendarLinksQueryKey>
  >({
    queryKey: getV2BookingsBookingUidCalendarLinksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        ['calendar-links'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUidCalendarLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidCalendarLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidCalendarLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUidCalendarLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidCalendarLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['calendar-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidCalendarLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsBookingUidReferencesQueryKey(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['references']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bookings/{bookingUid}/references', params, keyArgs] as const
}

export function getV2BookingsBookingUidReferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['references']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidReferencesQueryKey>
  >({
    queryKey: getV2BookingsBookingUidReferencesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .references.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUidReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUidReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsBookingUidConferencingSessionsQueryKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/conferencing-sessions', params] as const
}

export function getV2BookingsBookingUidConferencingSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidConferencingSessionsQueryKey>
  >({
    queryKey: getV2BookingsBookingUidConferencingSessionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        ['conferencing-sessions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUidConferencingSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidConferencingSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidConferencingSessionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUidConferencingSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidConferencingSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['conferencing-sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidConferencingSessionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV2BookingsBookingUidLocationMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/location', 'PATCH'] as const
}

export function getPatchV2BookingsBookingUidLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['location']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['location']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2BookingsBookingUidLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).location.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2BookingsBookingUidLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['location']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['location']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['location']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2BookingsBookingUidLocationMutationOptions<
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

export function getV2BookingsBookingUidAttendeesQueryKey(
  params: Parameters<typeof client.v2.bookings>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/attendees', params] as const
}

export function getV2BookingsBookingUidAttendeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidAttendeesQueryKey>
  >({
    queryKey: getV2BookingsBookingUidAttendeesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .attendees.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUidAttendees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidAttendeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidAttendeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUidAttendees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidAttendeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidAttendeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2BookingsBookingUidAttendeesMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/attendees', 'POST'] as const
}

export function getPostV2BookingsBookingUidAttendeesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidAttendeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).attendees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['attendees']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidAttendeesMutationOptions<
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

export function getV2BookingsBookingUidAttendeesAttendeeIdQueryKey(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
) {
  return ['v2', '/v2/bookings/{bookingUid}/attendees/{attendeeId}', params, params2] as const
}

export function getV2BookingsBookingUidAttendeesAttendeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingUidAttendeesAttendeeIdQueryKey>
  >({
    queryKey: getV2BookingsBookingUidAttendeesAttendeeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .attendees(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingUidAttendeesAttendeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidAttendeesAttendeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2BookingsBookingUidAttendeesAttendeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingUidAttendeesAttendeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingUidAttendeesAttendeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingUidAttendeesAttendeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2BookingsBookingUidAttendeesAttendeeIdMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/attendees/{attendeeId}', 'DELETE'] as const
}

export function getDeleteV2BookingsBookingUidAttendeesAttendeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2BookingsBookingUidAttendeesAttendeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .attendees(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2BookingsBookingUidAttendeesAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  params2: Parameters<ReturnType<typeof client.v2.bookings>['attendees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.bookings>['attendees']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2BookingsBookingUidAttendeesAttendeeIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2BookingsBookingUidGuestsMutationKey() {
  return ['v2', '/v2/bookings/{bookingUid}/guests', 'POST'] as const
}

export function getPostV2BookingsBookingUidGuestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['guests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['guests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingUidGuestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).guests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingUidGuests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['guests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['guests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.bookings>['guests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingUidGuestsMutationOptions<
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

export function getV2CalendarsConnectionsQueryKey() {
  return ['v2', '/v2/calendars/connections'] as const
}

export function getV2CalendarsConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.connections.get>>['error'], null>,
>(options: Parameters<typeof client.v2.calendars.connections.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsConnectionsQueryKey>
  >({
    queryKey: getV2CalendarsConnectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendars.connections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.connections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.calendars.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CalendarsConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CalendarsConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.connections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.calendars.connections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.calendars.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CalendarsConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CalendarsConnectionsConnectionIdEventsQueryKey(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/connections/{connectionId}/events', params, keyArgs] as const
}

export function getV2CalendarsConnectionsConnectionIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsConnectionsConnectionIdEventsQueryKey>
  >({
    queryKey: getV2CalendarsConnectionsConnectionIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendars
        .connections(params)
        .events.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsConnectionsConnectionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsConnectionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsConnectionsConnectionIdEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsConnectionsConnectionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsConnectionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsConnectionsConnectionIdEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CalendarsConnectionsConnectionIdEventsMutationKey() {
  return ['v2', '/v2/calendars/connections/{connectionId}/events', 'POST'] as const
}

export function getPostV2CalendarsConnectionsConnectionIdEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.calendars.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CalendarsConnectionsConnectionIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars
        .connections(params)
        .events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CalendarsConnectionsConnectionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.v2.calendars.connections>['events']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CalendarsConnectionsConnectionIdEventsMutationOptions<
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

export function getV2CalendarsConnectionsConnectionIdEventsEventIdQueryKey(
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

export function getV2CalendarsConnectionsConnectionIdEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsConnectionsConnectionIdEventsEventIdQueryKey>
  >({
    queryKey: getV2CalendarsConnectionsConnectionIdEventsEventIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendars
        .connections(params)
        .events(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsConnectionsConnectionIdEventsEventId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsConnectionIdEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsConnectionsConnectionIdEventsEventIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsConnectionsConnectionIdEventsEventId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsConnectionIdEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsConnectionsConnectionIdEventsEventIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2CalendarsConnectionsConnectionIdEventsEventIdMutationKey() {
  return ['v2', '/v2/calendars/connections/{connectionId}/events/{eventId}', 'DELETE'] as const
}

export function getDeleteV2CalendarsConnectionsConnectionIdEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CalendarsConnectionsConnectionIdEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars
        .connections(params)
        .events(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CalendarsConnectionsConnectionIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CalendarsConnectionsConnectionIdEventsEventIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2CalendarsConnectionsConnectionIdEventsEventIdMutationKey() {
  return ['v2', '/v2/calendars/connections/{connectionId}/events/{eventId}', 'PATCH'] as const
}

export function getPatchV2CalendarsConnectionsConnectionIdEventsEventIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CalendarsConnectionsConnectionIdEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars
        .connections(params)
        .events(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CalendarsConnectionsConnectionIdEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars.connections>['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['events']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2CalendarsConnectionsConnectionIdEventsEventIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CalendarsConnectionsConnectionIdFreebusyQueryKey(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/connections/{connectionId}/freebusy', params, keyArgs] as const
}

export function getV2CalendarsConnectionsConnectionIdFreebusyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsConnectionsConnectionIdFreebusyQueryKey>
  >({
    queryKey: getV2CalendarsConnectionsConnectionIdFreebusyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendars
        .connections(params)
        .freebusy.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsConnectionsConnectionIdFreebusy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsConnectionIdFreebusyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsConnectionsConnectionIdFreebusyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsConnectionsConnectionIdFreebusy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars.connections>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsConnectionsConnectionIdFreebusyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars.connections>['freebusy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsConnectionsConnectionIdFreebusyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CalendarsCalendarEventsEventUidQueryKey(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
) {
  return ['v2', '/v2/calendars/{calendar}/events/{eventUid}', params, params2] as const
}

export function getV2CalendarsCalendarEventsEventUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsCalendarEventsEventUidQueryKey>
  >({
    queryKey: getV2CalendarsCalendarEventsEventUidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .events(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsCalendarEventsEventUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarEventsEventUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsCalendarEventsEventUidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsCalendarEventsEventUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarEventsEventUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsCalendarEventsEventUidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2CalendarsCalendarEventsEventUidMutationKey() {
  return ['v2', '/v2/calendars/{calendar}/events/{eventUid}', 'DELETE'] as const
}

export function getDeleteV2CalendarsCalendarEventsEventUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CalendarsCalendarEventsEventUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .events(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CalendarsCalendarEventsEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars>['events']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CalendarsCalendarEventsEventUidMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2CalendarsCalendarEventsEventUidMutationKey() {
  return ['v2', '/v2/calendars/{calendar}/events/{eventUid}', 'PATCH'] as const
}

export function getPatchV2CalendarsCalendarEventsEventUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CalendarsCalendarEventsEventUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars(params).events(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CalendarsCalendarEventsEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['events']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars>['events']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2CalendarsCalendarEventsEventUidMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CalendarsCalendarEventEventUidQueryKey(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
) {
  return ['v2', '/v2/calendars/{calendar}/event/{eventUid}', params, params2] as const
}

export function getV2CalendarsCalendarEventEventUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsCalendarEventEventUidQueryKey>
  >({
    queryKey: getV2CalendarsCalendarEventEventUidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .event(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsCalendarEventEventUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarEventEventUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsCalendarEventEventUidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsCalendarEventEventUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarEventEventUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsCalendarEventEventUidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV2CalendarsCalendarEventEventUidMutationKey() {
  return ['v2', '/v2/calendars/{calendar}/event/{eventUid}', 'PATCH'] as const
}

export function getPatchV2CalendarsCalendarEventEventUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CalendarsCalendarEventEventUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars(params).event(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CalendarsCalendarEventEventUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  params2: Parameters<ReturnType<typeof client.v2.calendars>['event']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.calendars>['event']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2CalendarsCalendarEventEventUidMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CalendarsCalendarEventsQueryKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/events', params, keyArgs] as const
}

export function getV2CalendarsCalendarEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsCalendarEventsQueryKey>
  >({
    queryKey: getV2CalendarsCalendarEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .events.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsCalendarEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsCalendarEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsCalendarEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsCalendarEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CalendarsCalendarEventsMutationKey() {
  return ['v2', '/v2/calendars/{calendar}/events', 'POST'] as const
}

export function getPostV2CalendarsCalendarEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.calendars>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CalendarsCalendarEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars(params).events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CalendarsCalendarEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['events']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.calendars>['events']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CalendarsCalendarEventsMutationOptions<TError, TOnMutateResult>(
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

export function getV2CalendarsCalendarFreebusyQueryKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['freebusy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/freebusy', params, keyArgs] as const
}

export function getV2CalendarsCalendarFreebusyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['freebusy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsCalendarFreebusyQueryKey>
  >({
    queryKey: getV2CalendarsCalendarFreebusyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .freebusy.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsCalendarFreebusy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarFreebusyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['freebusy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsCalendarFreebusyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsCalendarFreebusy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['freebusy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarFreebusyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['freebusy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsCalendarFreebusyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CalendarsIcsFeedSaveMutationKey() {
  return ['v2', '/v2/calendars/ics-feed/save', 'POST'] as const
}

export function getPostV2CalendarsIcsFeedSaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['save']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[0]
      options: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CalendarsIcsFeedSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars['ics-feed'].save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CalendarsIcsFeedSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['save']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[0]
          options: Parameters<(typeof client.v2.calendars)['ics-feed']['save']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CalendarsIcsFeedSaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CalendarsIcsFeedCheckQueryKey() {
  return ['v2', '/v2/calendars/ics-feed/check'] as const
}

export function getV2CalendarsIcsFeedCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2.calendars)['ics-feed']['check']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsIcsFeedCheckQueryKey>
  >({
    queryKey: getV2CalendarsIcsFeedCheckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendars['ics-feed'].check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsIcsFeedCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsIcsFeedCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.calendars)['ics-feed']['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CalendarsIcsFeedCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CalendarsIcsFeedCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.calendars)['ics-feed']['check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsIcsFeedCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.calendars)['ics-feed']['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CalendarsIcsFeedCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CalendarsBusyTimesQueryKey(
  options: Parameters<(typeof client.v2.calendars)['busy-times']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/busy-times', keyArgs] as const
}

export function getV2CalendarsBusyTimesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2.calendars)['busy-times']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsBusyTimesQueryKey>
  >({
    queryKey: getV2CalendarsBusyTimesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendars['busy-times'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsBusyTimes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsBusyTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.calendars)['busy-times']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CalendarsBusyTimesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CalendarsBusyTimes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.calendars)['busy-times']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsBusyTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.calendars)['busy-times']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CalendarsBusyTimesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CalendarsQueryKey() {
  return ['v2', '/v2/calendars'] as const
}

export function getV2CalendarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.get>>['error'], null>,
>(options: Parameters<typeof client.v2.calendars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsQueryKey>
  >({
    queryKey: getV2CalendarsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Calendars<
  TData = Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.calendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Calendars<
  TData = Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendars.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.calendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.calendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CalendarsCalendarConnectQueryKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['connect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/connect', params, keyArgs] as const
}

export function getV2CalendarsCalendarConnectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['connect']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsCalendarConnectQueryKey>
  >({
    queryKey: getV2CalendarsCalendarConnectQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .connect.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsCalendarConnect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarConnectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['connect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsCalendarConnectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsCalendarConnect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['connect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarConnectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['connect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsCalendarConnectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CalendarsCalendarSaveQueryKey(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['save']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendars/{calendar}/save', params, keyArgs] as const
}

export function getV2CalendarsCalendarSaveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['save']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsCalendarSaveQueryKey>
  >({
    queryKey: getV2CalendarsCalendarSaveQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .save.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsCalendarSave<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarSaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['save']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsCalendarSaveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsCalendarSave<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['save']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarSaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['save']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsCalendarSaveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CalendarsCalendarCredentialsMutationKey() {
  return ['v2', '/v2/calendars/{calendar}/credentials', 'POST'] as const
}

export function getPostV2CalendarsCalendarCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.calendars>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CalendarsCalendarCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars(params).credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CalendarsCalendarCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['credentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.calendars>['credentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CalendarsCalendarCredentialsMutationOptions<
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

export function getV2CalendarsCalendarCheckQueryKey(
  params: Parameters<typeof client.v2.calendars>[0],
) {
  return ['v2', '/v2/calendars/{calendar}/check', params] as const
}

export function getV2CalendarsCalendarCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: Parameters<ReturnType<typeof client.v2.calendars>['check']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarsCalendarCheckQueryKey>
  >({
    queryKey: getV2CalendarsCalendarCheckQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .calendars(params)
        .check.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CalendarsCalendarCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CalendarsCalendarCheckQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CalendarsCalendarCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CalendarsCalendarCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.calendars>['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CalendarsCalendarCheckQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CalendarsCalendarDisconnectMutationKey() {
  return ['v2', '/v2/calendars/{calendar}/disconnect', 'POST'] as const
}

export function getPostV2CalendarsCalendarDisconnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['disconnect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.calendars>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['disconnect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CalendarsCalendarDisconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.calendars(params).disconnect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CalendarsCalendarDisconnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['disconnect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.calendars>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.calendars>['disconnect']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.calendars>['disconnect']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CalendarsCalendarDisconnectMutationOptions<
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

export function getPostV2ConferencingAppConnectMutationKey() {
  return ['v2', '/v2/conferencing/{app}/connect', 'POST'] as const
}

export function getPostV2ConferencingAppConnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.conferencing>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['connect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ConferencingAppConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.conferencing(params).connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ConferencingAppConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['connect']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.conferencing>['connect']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ConferencingAppConnectMutationOptions<TError, TOnMutateResult>(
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

export function getV2ConferencingAppOauthAuthUrlQueryKey(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/conferencing/{app}/oauth/auth-url', params, keyArgs] as const
}

export function getV2ConferencingAppOauthAuthUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ConferencingAppOauthAuthUrlQueryKey>
  >({
    queryKey: getV2ConferencingAppOauthAuthUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .conferencing(params)
        .oauth['auth-url'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ConferencingAppOauthAuthUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingAppOauthAuthUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2ConferencingAppOauthAuthUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ConferencingAppOauthAuthUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingAppOauthAuthUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['auth-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2ConferencingAppOauthAuthUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ConferencingAppOauthCallbackQueryKey(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/conferencing/{app}/oauth/callback', params, keyArgs] as const
}

export function getV2ConferencingAppOauthCallbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ConferencingAppOauthCallbackQueryKey>
  >({
    queryKey: getV2ConferencingAppOauthCallbackQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .conferencing(params)
        .oauth.callback.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ConferencingAppOauthCallback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingAppOauthCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2ConferencingAppOauthCallbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ConferencingAppOauthCallback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingAppOauthCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.conferencing>['oauth']['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2ConferencingAppOauthCallbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ConferencingQueryKey() {
  return ['v2', '/v2/conferencing'] as const
}

export function getV2ConferencingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.get>>['error'], null>,
>(options: Parameters<typeof client.v2.conferencing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ConferencingQueryKey>
  >({
    queryKey: getV2ConferencingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.conferencing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Conferencing<
  TData = Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.conferencing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ConferencingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Conferencing<
  TData = Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.conferencing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.conferencing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ConferencingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ConferencingAppDefaultMutationKey() {
  return ['v2', '/v2/conferencing/{app}/default', 'POST'] as const
}

export function getPostV2ConferencingAppDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['default']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.conferencing>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['default']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ConferencingAppDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.conferencing(params).default.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ConferencingAppDefault<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['default']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['default']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.conferencing>['default']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ConferencingAppDefaultMutationOptions<TError, TOnMutateResult>(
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

export function getV2ConferencingDefaultQueryKey() {
  return ['v2', '/v2/conferencing/default'] as const
}

export function getV2ConferencingDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.default.get>>['error'], null>,
>(options: Parameters<typeof client.v2.conferencing.default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ConferencingDefaultQueryKey>
  >({
    queryKey: getV2ConferencingDefaultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.conferencing.default.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ConferencingDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.default.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.conferencing.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ConferencingDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ConferencingDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.conferencing.default.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.conferencing.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ConferencingDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.conferencing.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ConferencingDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2ConferencingAppDisconnectMutationKey() {
  return ['v2', '/v2/conferencing/{app}/disconnect', 'DELETE'] as const
}

export function getDeleteV2ConferencingAppDisconnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.conferencing>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[0]
      options: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ConferencingAppDisconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.conferencing(params).disconnect.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ConferencingAppDisconnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.conferencing>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[0]
          options: Parameters<ReturnType<typeof client.v2.conferencing>['disconnect']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ConferencingAppDisconnectMutationOptions<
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

export function getV2OauthClientsClientIdUsersQueryKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/oauth-clients/{clientId}/users', params, keyArgs] as const
}

export function getV2OauthClientsClientIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OauthClientsClientIdUsersQueryKey>
  >({
    queryKey: getV2OauthClientsClientIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['oauth-clients'](params).users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2OauthClientsClientIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2OauthClientsClientIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2OauthClientsClientIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2OauthClientsClientIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2OauthClientsClientIdUsersMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users', 'POST'] as const
}

export function getPostV2OauthClientsClientIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['oauth-clients']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OauthClientsClientIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OauthClientsClientIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OauthClientsClientIdUsersMutationOptions<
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

export function getV2OauthClientsClientIdUsersUserIdQueryKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
) {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}', params, params2] as const
}

export function getV2OauthClientsClientIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OauthClientsClientIdUsersUserIdQueryKey>
  >({
    queryKey: getV2OauthClientsClientIdUsersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['oauth-clients'](params)
        .users(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2OauthClientsClientIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2OauthClientsClientIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2OauthClientsClientIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2OauthClientsClientIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2OauthClientsClientIdUsersUserIdMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}', 'DELETE'] as const
}

export function getDeleteV2OauthClientsClientIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2OauthClientsClientIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params)
        .users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2OauthClientsClientIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2OauthClientsClientIdUsersUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2OauthClientsClientIdUsersUserIdMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}', 'PATCH'] as const
}

export function getPatchV2OauthClientsClientIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2OauthClientsClientIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params)
        .users(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2OauthClientsClientIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['users']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2OauthClientsClientIdUsersUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OauthClientsClientIdUsersUserIdForceRefreshMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/users/{userId}/force-refresh', 'POST'] as const
}

export function getPostV2OauthClientsClientIdUsersUserIdForceRefreshMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OauthClientsClientIdUsersUserIdForceRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params)
        .users(params2)
        ['force-refresh'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OauthClientsClientIdUsersUserIdForceRefreshMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OauthClientIdRefreshMutationKey() {
  return ['v2', '/v2/oauth/{clientId}/refresh', 'POST'] as const
}

export function getPostV2OauthClientIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.oauth>['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.oauth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.oauth>['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OauthClientIdRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.oauth(params).refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OauthClientIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.oauth>['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.oauth>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.oauth>['refresh']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.oauth>['refresh']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OauthClientIdRefreshMutationOptions<TError, TOnMutateResult>(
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

export function getV2OauthClientsClientIdWebhooksQueryKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks', params, keyArgs] as const
}

export function getV2OauthClientsClientIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OauthClientsClientIdWebhooksQueryKey>
  >({
    queryKey: getV2OauthClientsClientIdWebhooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['oauth-clients'](params).webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2OauthClientsClientIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2OauthClientsClientIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2OauthClientsClientIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2OauthClientsClientIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2OauthClientsClientIdWebhooksMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks', 'POST'] as const
}

export function getPostV2OauthClientsClientIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['oauth-clients']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OauthClientsClientIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OauthClientsClientIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']>[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OauthClientsClientIdWebhooksMutationOptions<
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

export function getDeleteV2OauthClientsClientIdWebhooksMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks', 'DELETE'] as const
}

export function getDeleteV2OauthClientsClientIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['oauth-clients']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2OauthClientsClientIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params).webhooks.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2OauthClientsClientIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2OauthClientsClientIdWebhooksMutationOptions<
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

export function getV2OauthClientsClientIdWebhooksWebhookIdQueryKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
) {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks/{webhookId}', params, params2] as const
}

export function getV2OauthClientsClientIdWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OauthClientsClientIdWebhooksWebhookIdQueryKey>
  >({
    queryKey: getV2OauthClientsClientIdWebhooksWebhookIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['oauth-clients'](params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2OauthClientsClientIdWebhooksWebhookId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2OauthClientsClientIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2OauthClientsClientIdWebhooksWebhookId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2OauthClientsClientIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2OauthClientsClientIdWebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteV2OauthClientsClientIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2OauthClientsClientIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params)
        .webhooks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2OauthClientsClientIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2OauthClientsClientIdWebhooksWebhookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2OauthClientsClientIdWebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function getPatchV2OauthClientsClientIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2OauthClientsClientIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params)
        .webhooks(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2OauthClientsClientIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['webhooks']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2OauthClientsClientIdWebhooksWebhookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OauthClientsQueryKey() {
  return ['v2', '/v2/oauth-clients'] as const
}

export function getV2OauthClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>['error'], null>,
>(options: Parameters<(typeof client.v2)['oauth-clients']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OauthClientsQueryKey>
  >({
    queryKey: getV2OauthClientsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['oauth-clients'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2OauthClients<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['oauth-clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2OauthClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2OauthClients<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['oauth-clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['oauth-clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2OauthClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2OauthClientsMutationKey() {
  return ['v2', '/v2/oauth-clients', 'POST'] as const
}

export function getPostV2OauthClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['oauth-clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['oauth-clients']['post']>[0]
      options: Parameters<(typeof client.v2)['oauth-clients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OauthClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OauthClients<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['oauth-clients']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['oauth-clients']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['oauth-clients']['post']>[0]
          options: Parameters<(typeof client.v2)['oauth-clients']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OauthClientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OauthClientsClientIdQueryKey(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
) {
  return ['v2', '/v2/oauth-clients/{clientId}', params] as const
}

export function getV2OauthClientsClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OauthClientsClientIdQueryKey>
  >({
    queryKey: getV2OauthClientsClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['oauth-clients'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2OauthClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2OauthClientsClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2OauthClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2OauthClientsClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2OauthClientsClientIdMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}', 'DELETE'] as const
}

export function getDeleteV2OauthClientsClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['oauth-clients']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2OauthClientsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2OauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2OauthClientsClientIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2OauthClientsClientIdMutationKey() {
  return ['v2', '/v2/oauth-clients/{clientId}', 'PATCH'] as const
}

export function getPatchV2OauthClientsClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['oauth-clients']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2OauthClientsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['oauth-clients'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2OauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['oauth-clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['oauth-clients']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2OauthClientsClientIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2DestinationCalendarsMutationKey() {
  return ['v2', '/v2/destination-calendars', 'PUT'] as const
}

export function getPutV2DestinationCalendarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['destination-calendars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['destination-calendars']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['destination-calendars']['put']>[0]
      options: Parameters<(typeof client.v2)['destination-calendars']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2DestinationCalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['destination-calendars'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2DestinationCalendars<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['destination-calendars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['destination-calendars']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['destination-calendars']['put']>[0]
          options: Parameters<(typeof client.v2)['destination-calendars']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2DestinationCalendarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EventTypesQueryKey(
  options: Parameters<(typeof client.v2)['event-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/event-types', keyArgs] as const
}

export function getV2EventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>['error'], null>,
>(options: Parameters<(typeof client.v2)['event-types']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EventTypesQueryKey>
  >({
    queryKey: getV2EventTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['event-types'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EventTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['event-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EventTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EventTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['event-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['event-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EventTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EventTypesMutationKey() {
  return ['v2', '/v2/event-types', 'POST'] as const
}

export function getPostV2EventTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['event-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['event-types']['post']>[0]
      options: Parameters<(typeof client.v2)['event-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EventTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EventTypes<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['event-types']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['event-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['event-types']['post']>[0]
          options: Parameters<(typeof client.v2)['event-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EventTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EventTypesEventTypeIdQueryKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
) {
  return ['v2', '/v2/event-types/{eventTypeId}', params] as const
}

export function getV2EventTypesEventTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['event-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EventTypesEventTypeIdQueryKey>
  >({
    queryKey: getV2EventTypesEventTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['event-types'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EventTypesEventTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2EventTypesEventTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EventTypesEventTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EventTypesEventTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2EventTypesEventTypeIdMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}', 'DELETE'] as const
}

export function getDeleteV2EventTypesEventTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['event-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EventTypesEventTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EventTypesEventTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['event-types']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EventTypesEventTypeIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2EventTypesEventTypeIdMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}', 'PATCH'] as const
}

export function getPatchV2EventTypesEventTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['event-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2EventTypesEventTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2EventTypesEventTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['event-types']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2EventTypesEventTypeIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2EventTypesEventTypeIdWebhooksQueryKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks', params, keyArgs] as const
}

export function getV2EventTypesEventTypeIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EventTypesEventTypeIdWebhooksQueryKey>
  >({
    queryKey: getV2EventTypesEventTypeIdWebhooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['event-types'](params).webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EventTypesEventTypeIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2EventTypesEventTypeIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EventTypesEventTypeIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EventTypesEventTypeIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EventTypesEventTypeIdWebhooksMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks', 'POST'] as const
}

export function getPostV2EventTypesEventTypeIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['event-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EventTypesEventTypeIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EventTypesEventTypeIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EventTypesEventTypeIdWebhooksMutationOptions<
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

export function getDeleteV2EventTypesEventTypeIdWebhooksMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks', 'DELETE'] as const
}

export function getDeleteV2EventTypesEventTypeIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['event-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EventTypesEventTypeIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params).webhooks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EventTypesEventTypeIdWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']>[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['event-types']>['webhooks']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EventTypesEventTypeIdWebhooksMutationOptions<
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

export function getV2EventTypesEventTypeIdWebhooksWebhookIdQueryKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
) {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks/{webhookId}', params, params2] as const
}

export function getV2EventTypesEventTypeIdWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EventTypesEventTypeIdWebhooksWebhookIdQueryKey>
  >({
    queryKey: getV2EventTypesEventTypeIdWebhooksWebhookIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['event-types'](params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EventTypesEventTypeIdWebhooksWebhookId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2EventTypesEventTypeIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EventTypesEventTypeIdWebhooksWebhookId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EventTypesEventTypeIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2EventTypesEventTypeIdWebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteV2EventTypesEventTypeIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EventTypesEventTypeIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params)
        .webhooks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EventTypesEventTypeIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EventTypesEventTypeIdWebhooksWebhookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2EventTypesEventTypeIdWebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function getPatchV2EventTypesEventTypeIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2EventTypesEventTypeIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params)
        .webhooks(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2EventTypesEventTypeIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['webhooks']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2EventTypesEventTypeIdWebhooksWebhookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EventTypesEventTypeIdPrivateLinksQueryKey(
  params: Parameters<(typeof client.v2)['event-types']>[0],
) {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links', params] as const
}

export function getV2EventTypesEventTypeIdPrivateLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EventTypesEventTypeIdPrivateLinksQueryKey>
  >({
    queryKey: getV2EventTypesEventTypeIdPrivateLinksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['event-types'](params)['private-links'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EventTypesEventTypeIdPrivateLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdPrivateLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2EventTypesEventTypeIdPrivateLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EventTypesEventTypeIdPrivateLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EventTypesEventTypeIdPrivateLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EventTypesEventTypeIdPrivateLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EventTypesEventTypeIdPrivateLinksMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links', 'POST'] as const
}

export function getPostV2EventTypesEventTypeIdPrivateLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['event-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EventTypesEventTypeIdPrivateLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params)['private-links'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EventTypesEventTypeIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['event-types']>['private-links']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['event-types']>['private-links']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EventTypesEventTypeIdPrivateLinksMutationOptions<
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

export function getDeleteV2EventTypesEventTypeIdPrivateLinksLinkIdMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links/{linkId}', 'DELETE'] as const
}

export function getDeleteV2EventTypesEventTypeIdPrivateLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EventTypesEventTypeIdPrivateLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params)
        ['private-links'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EventTypesEventTypeIdPrivateLinksLinkIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2EventTypesEventTypeIdPrivateLinksLinkIdMutationKey() {
  return ['v2', '/v2/event-types/{eventTypeId}/private-links/{linkId}', 'PATCH'] as const
}

export function getPatchV2EventTypesEventTypeIdPrivateLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2EventTypesEventTypeIdPrivateLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['event-types'](params)
        ['private-links'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['event-types']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['event-types']>['private-links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['event-types']>['private-links']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2EventTypesEventTypeIdPrivateLinksLinkIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2MeQueryKey() {
  return ['v2', '/v2/me'] as const
}

export function getV2MeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.get>>['error'], null>,
>(options: Parameters<typeof client.v2.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2MeQueryKey>
  >({
    queryKey: getV2MeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Me<
  TData = Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Me<
  TData = Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV2MeMutationKey() {
  return ['v2', '/v2/me', 'PATCH'] as const
}

export function getPatchV2MeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.me.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.me.patch>[0]
      options: Parameters<typeof client.v2.me.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2MeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.me.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2Me<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.me.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.me.patch>[0]
          options: Parameters<typeof client.v2.me.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2MeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AuthOauth2ClientsClientIdQueryKey(
  params: Parameters<typeof client.v2.auth.oauth2.clients>[0],
) {
  return ['v2', '/v2/auth/oauth2/clients/{clientId}', params] as const
}

export function getV2AuthOauth2ClientsClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth.oauth2.clients>[0],
  options?: Parameters<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AuthOauth2ClientsClientIdQueryKey>
  >({
    queryKey: getV2AuthOauth2ClientsClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.auth.oauth2
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AuthOauth2ClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth.oauth2.clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AuthOauth2ClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AuthOauth2ClientsClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AuthOauth2ClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.auth.oauth2.clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AuthOauth2ClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.auth.oauth2.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AuthOauth2ClientsClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2AuthOauth2TokenMutationKey() {
  return ['v2', '/v2/auth/oauth2/token', 'POST'] as const
}

export function getPostV2AuthOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.auth.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.auth.oauth2.token.post>[0]
      options?: Parameters<typeof client.v2.auth.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AuthOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.auth.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AuthOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.auth.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.auth.oauth2.token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.auth.oauth2.token.post>[0]
          options?: Parameters<typeof client.v2.auth.oauth2.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AuthOauth2TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SchedulesQueryKey() {
  return ['v2', '/v2/schedules'] as const
}

export function getV2SchedulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(options: Parameters<typeof client.v2.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SchedulesQueryKey>
  >({
    queryKey: getV2SchedulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Schedules<
  TData = Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2SchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Schedules<
  TData = Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2SchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2SchedulesMutationKey() {
  return ['v2', '/v2/schedules', 'POST'] as const
}

export function getPostV2SchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.schedules.post>[0]
      options: Parameters<typeof client.v2.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.schedules.post>[0]
          options: Parameters<typeof client.v2.schedules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SchedulesDefaultQueryKey() {
  return ['v2', '/v2/schedules/default'] as const
}

export function getV2SchedulesDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.schedules.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.default.get>>['error'], null>,
>(options: Parameters<typeof client.v2.schedules.default.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.default.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SchedulesDefaultQueryKey>
  >({
    queryKey: getV2SchedulesDefaultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.schedules.default.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SchedulesDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.schedules.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.default.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.schedules.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.schedules.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2SchedulesDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SchedulesDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.schedules.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.default.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.schedules.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.schedules.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2SchedulesDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.v2.schedules>[0],
) {
  return ['v2', '/v2/schedules/{scheduleId}', params] as const
}

export function getV2SchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SchedulesScheduleIdQueryKey>
  >({
    queryKey: getV2SchedulesScheduleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .schedules(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2SchedulesScheduleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2SchedulesScheduleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2SchedulesScheduleIdMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'DELETE'] as const
}

export function getDeleteV2SchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SchedulesScheduleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2SchedulesScheduleIdMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'PATCH'] as const
}

export function getPatchV2SchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[0]
      options: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[0]
          options: Parameters<ReturnType<typeof client.v2.schedules>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2SchedulesScheduleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2SelectedCalendarsMutationKey() {
  return ['v2', '/v2/selected-calendars', 'POST'] as const
}

export function getPostV2SelectedCalendarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['selected-calendars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['selected-calendars']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['selected-calendars']['post']>[0]
      options: Parameters<(typeof client.v2)['selected-calendars']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SelectedCalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['selected-calendars'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SelectedCalendars<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['selected-calendars']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['selected-calendars']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['selected-calendars']['post']>[0]
          options: Parameters<(typeof client.v2)['selected-calendars']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SelectedCalendarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2SelectedCalendarsMutationKey() {
  return ['v2', '/v2/selected-calendars', 'DELETE'] as const
}

export function getDeleteV2SelectedCalendarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['selected-calendars']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['selected-calendars']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2)['selected-calendars']['delete']>[0]
      options: Parameters<(typeof client.v2)['selected-calendars']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SelectedCalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['selected-calendars'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SelectedCalendars<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['selected-calendars']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['selected-calendars']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v2)['selected-calendars']['delete']>[0]
          options: Parameters<(typeof client.v2)['selected-calendars']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SelectedCalendarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SlotsQueryKey(options: Parameters<typeof client.v2.slots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/slots', keyArgs] as const
}

export function getV2SlotsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.get>>['error'], null>,
>(options: Parameters<typeof client.v2.slots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SlotsQueryKey>
  >({
    queryKey: getV2SlotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.slots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Slots<
  TData = Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SlotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.slots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2SlotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Slots<
  TData = Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.slots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SlotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.slots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2SlotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2SlotsReservationsMutationKey() {
  return ['v2', '/v2/slots/reservations', 'POST'] as const
}

export function getPostV2SlotsReservationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.reservations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.slots.reservations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.slots.reservations.post>[0]
      options: Parameters<typeof client.v2.slots.reservations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SlotsReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.slots.reservations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SlotsReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.slots.reservations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.slots.reservations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.slots.reservations.post>[0]
          options: Parameters<typeof client.v2.slots.reservations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SlotsReservationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SlotsReservationsUidQueryKey(
  params: Parameters<typeof client.v2.slots.reservations>[0],
) {
  return ['v2', '/v2/slots/reservations/{uid}', params] as const
}

export function getV2SlotsReservationsUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options: Parameters<ReturnType<typeof client.v2.slots.reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SlotsReservationsUidQueryKey>
  >({
    queryKey: getV2SlotsReservationsUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.slots
        .reservations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SlotsReservationsUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SlotsReservationsUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.slots.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2SlotsReservationsUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SlotsReservationsUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SlotsReservationsUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.slots.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2SlotsReservationsUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2SlotsReservationsUidMutationKey() {
  return ['v2', '/v2/slots/reservations/{uid}', 'DELETE'] as const
}

export function getDeleteV2SlotsReservationsUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.slots.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SlotsReservationsUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.slots.reservations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SlotsReservationsUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v2.slots.reservations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SlotsReservationsUidMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2SlotsReservationsUidMutationKey() {
  return ['v2', '/v2/slots/reservations/{uid}', 'PATCH'] as const
}

export function getPatchV2SlotsReservationsUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.slots.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[0]
      options: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SlotsReservationsUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.slots.reservations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SlotsReservationsUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.slots.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.slots.reservations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[0]
          options: Parameters<ReturnType<typeof client.v2.slots.reservations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2SlotsReservationsUidMutationOptions<TError, TOnMutateResult>(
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

export function getV2StripeConnectQueryKey() {
  return ['v2', '/v2/stripe/connect'] as const
}

export function getV2StripeConnectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stripe.connect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stripe.connect.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StripeConnectQueryKey>
  >({
    queryKey: getV2StripeConnectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stripe.connect.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2StripeConnect<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stripe.connect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StripeConnectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stripe.connect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2StripeConnectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2StripeConnect<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stripe.connect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.stripe.connect.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StripeConnectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stripe.connect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2StripeConnectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2StripeSaveQueryKey(options: Parameters<typeof client.v2.stripe.save.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stripe/save', keyArgs] as const
}

export function getV2StripeSaveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.save.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stripe.save.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StripeSaveQueryKey>
  >({
    queryKey: getV2StripeSaveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stripe.save.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2StripeSave<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.save.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StripeSaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stripe.save.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2StripeSaveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2StripeSave<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.save.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.stripe.save.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StripeSaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stripe.save.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2StripeSaveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2StripeCheckQueryKey() {
  return ['v2', '/v2/stripe/check'] as const
}

export function getV2StripeCheckQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.check.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stripe.check.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StripeCheckQueryKey>
  >({
    queryKey: getV2StripeCheckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stripe.check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2StripeCheck<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.check.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StripeCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stripe.check.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2StripeCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2StripeCheck<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stripe.check.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.stripe.check.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StripeCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stripe.check.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2StripeCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2VerifiedResourcesEmailsVerificationCodeRequestMutationKey() {
  return ['v2', '/v2/verified-resources/emails/verification-code/request', 'POST'] as const
}

export function getPostV2VerifiedResourcesEmailsVerificationCodeRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VerifiedResourcesEmailsVerificationCodeRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['verified-resources'].emails[
        'verification-code'
      ].request.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
          >[0]
          options: Parameters<
            (typeof client.v2)['verified-resources']['emails']['verification-code']['request']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VerifiedResourcesEmailsVerificationCodeRequestMutationOptions<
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

export function getPostV2VerifiedResourcesPhonesVerificationCodeRequestMutationKey() {
  return ['v2', '/v2/verified-resources/phones/verification-code/request', 'POST'] as const
}

export function getPostV2VerifiedResourcesPhonesVerificationCodeRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VerifiedResourcesPhonesVerificationCodeRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['verified-resources'].phones[
        'verification-code'
      ].request.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
          >[0]
          options: Parameters<
            (typeof client.v2)['verified-resources']['phones']['verification-code']['request']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VerifiedResourcesPhonesVerificationCodeRequestMutationOptions<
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

export function getPostV2VerifiedResourcesEmailsVerificationCodeVerifyMutationKey() {
  return ['v2', '/v2/verified-resources/emails/verification-code/verify', 'POST'] as const
}

export function getPostV2VerifiedResourcesEmailsVerificationCodeVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VerifiedResourcesEmailsVerificationCodeVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['verified-resources'].emails[
        'verification-code'
      ].verify.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
          >[0]
          options: Parameters<
            (typeof client.v2)['verified-resources']['emails']['verification-code']['verify']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VerifiedResourcesEmailsVerificationCodeVerifyMutationOptions<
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

export function getPostV2VerifiedResourcesPhonesVerificationCodeVerifyMutationKey() {
  return ['v2', '/v2/verified-resources/phones/verification-code/verify', 'POST'] as const
}

export function getPostV2VerifiedResourcesPhonesVerificationCodeVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
      >[0]
      options: Parameters<
        (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VerifiedResourcesPhonesVerificationCodeVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['verified-resources'].phones[
        'verification-code'
      ].verify.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
          >[0]
          options: Parameters<
            (typeof client.v2)['verified-resources']['phones']['verification-code']['verify']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2VerifiedResourcesPhonesVerificationCodeVerifyMutationOptions<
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

export function getV2VerifiedResourcesEmailsQueryKey(
  options: Parameters<(typeof client.v2)['verified-resources']['emails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/verified-resources/emails', keyArgs] as const
}

export function getV2VerifiedResourcesEmailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2)['verified-resources']['emails']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VerifiedResourcesEmailsQueryKey>
  >({
    queryKey: getV2VerifiedResourcesEmailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['verified-resources'].emails.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2VerifiedResourcesEmails<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['verified-resources']['emails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2VerifiedResourcesEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VerifiedResourcesEmails<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['verified-resources']['emails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['verified-resources']['emails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2VerifiedResourcesEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VerifiedResourcesPhonesQueryKey(
  options: Parameters<(typeof client.v2)['verified-resources']['phones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/verified-resources/phones', keyArgs] as const
}

export function getV2VerifiedResourcesPhonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2)['verified-resources']['phones']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VerifiedResourcesPhonesQueryKey>
  >({
    queryKey: getV2VerifiedResourcesPhonesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['verified-resources'].phones.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2VerifiedResourcesPhones<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesPhonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['verified-resources']['phones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2VerifiedResourcesPhonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VerifiedResourcesPhones<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['verified-resources']['phones']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesPhonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['verified-resources']['phones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2VerifiedResourcesPhonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VerifiedResourcesEmailsIdQueryKey(
  params: Parameters<(typeof client.v2)['verified-resources']['emails']>[0],
) {
  return ['v2', '/v2/verified-resources/emails/{id}', params] as const
}

export function getV2VerifiedResourcesEmailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['emails']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VerifiedResourcesEmailsIdQueryKey>
  >({
    queryKey: getV2VerifiedResourcesEmailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['verified-resources']
        .emails(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VerifiedResourcesEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['emails']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesEmailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2VerifiedResourcesEmailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VerifiedResourcesEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['emails']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesEmailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['emails']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2VerifiedResourcesEmailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2VerifiedResourcesPhonesIdQueryKey(
  params: Parameters<(typeof client.v2)['verified-resources']['phones']>[0],
) {
  return ['v2', '/v2/verified-resources/phones/{id}', params] as const
}

export function getV2VerifiedResourcesPhonesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['phones']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VerifiedResourcesPhonesIdQueryKey>
  >({
    queryKey: getV2VerifiedResourcesPhonesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['verified-resources']
        .phones(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VerifiedResourcesPhonesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['phones']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesPhonesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2VerifiedResourcesPhonesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VerifiedResourcesPhonesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['verified-resources']['phones']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VerifiedResourcesPhonesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['verified-resources']['phones']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2VerifiedResourcesPhonesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey(options: Parameters<typeof client.v2.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/webhooks', keyArgs] as const
}

export function getV2WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options: Parameters<typeof client.v2.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksQueryKey>
  >({
    queryKey: getV2WebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2WebhooksMutationKey() {
  return ['v2', '/v2/webhooks', 'POST'] as const
}

export function getPostV2WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.webhooks.post>[0]
      options: Parameters<typeof client.v2.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.webhooks.post>[0]
          options: Parameters<typeof client.v2.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdQueryKey(params: Parameters<typeof client.v2.webhooks>[0]) {
  return ['v2', '/v2/webhooks/{webhookId}', params] as const
}

export function getV2WebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
  >({
    queryKey: getV2WebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .webhooks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'PATCH'] as const
}

export function getPatchV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[0]
      options: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[0]
          options: Parameters<ReturnType<typeof client.v2.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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
