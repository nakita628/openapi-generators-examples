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

export function getConsumerKey() {
  return ['consumer'] as const
}

export function getConsumerV1AppointmentsQueryKey(
  options?: Parameters<typeof client.consumer.v1.appointments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments', keyArgs] as const
}

export function getConsumerV1AppointmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>['error'], null>,
>(options?: Parameters<typeof client.consumer.v1.appointments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1AppointmentsQueryKey>
  >({
    queryKey: getConsumerV1AppointmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.appointments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1Appointments<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.appointments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1AppointmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1Appointments<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.appointments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1AppointmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConsumerV1AppointmentsMutationKey() {
  return ['consumer', '/consumer/v1/appointments', 'POST'] as const
}

export function getPostConsumerV1AppointmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.consumer.v1.appointments.post>[0]
      options?: Parameters<typeof client.consumer.v1.appointments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumerV1AppointmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1.appointments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConsumerV1Appointments<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.appointments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.consumer.v1.appointments.post>[0]
          options?: Parameters<typeof client.consumer.v1.appointments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumerV1AppointmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConsumerV1AppointmentsBookingfieldsQueryKey(
  options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments/bookingfields', keyArgs] as const
}

export function getConsumerV1AppointmentsBookingfieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1AppointmentsBookingfieldsQueryKey>
  >({
    queryKey: getConsumerV1AppointmentsBookingfieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.appointments.bookingfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1AppointmentsBookingfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsBookingfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1AppointmentsBookingfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1AppointmentsBookingfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsBookingfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1AppointmentsBookingfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1AppointmentsCustomfieldsQueryKey(
  options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments/customfields', keyArgs] as const
}

export function getConsumerV1AppointmentsCustomfieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1AppointmentsCustomfieldsQueryKey>
  >({
    queryKey: getConsumerV1AppointmentsCustomfieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.appointments.customfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1AppointmentsCustomfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsCustomfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1AppointmentsCustomfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1AppointmentsCustomfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsCustomfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1AppointmentsCustomfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1AppointmentsIdQueryKey(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
) {
  return ['consumer', '/consumer/v1/appointments/{id}', params] as const
}

export function getConsumerV1AppointmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1AppointmentsIdQueryKey>
  >({
    queryKey: getConsumerV1AppointmentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .appointments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1AppointmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1AppointmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1AppointmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AppointmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1AppointmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteConsumerV1AppointmentsIdMutationKey() {
  return ['consumer', '/consumer/v1/appointments/{id}', 'DELETE'] as const
}

export function getDeleteConsumerV1AppointmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.appointments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConsumerV1AppointmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1.appointments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConsumerV1AppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConsumerV1AppointmentsIdMutationOptions<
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

export function getPutConsumerV1AppointmentsIdBookMutationKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/book', 'PUT'] as const
}

export function getPutConsumerV1AppointmentsIdBookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.appointments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumerV1AppointmentsIdBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1.appointments(params).book.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConsumerV1AppointmentsIdBook<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[0]
          options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConsumerV1AppointmentsIdBookMutationOptions<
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

export function getPutConsumerV1AppointmentsIdCancelMutationKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/cancel', 'PUT'] as const
}

export function getPutConsumerV1AppointmentsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.appointments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumerV1AppointmentsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1
        .appointments(params)
        .cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConsumerV1AppointmentsIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']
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
  const mutationDefaults = getPutConsumerV1AppointmentsIdCancelMutationOptions<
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

export function getPutConsumerV1AppointmentsIdConfirmMutationKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/confirm', 'PUT'] as const
}

export function getPutConsumerV1AppointmentsIdConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.appointments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumerV1AppointmentsIdConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1
        .appointments(params)
        .confirm.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConsumerV1AppointmentsIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']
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
  const mutationDefaults = getPutConsumerV1AppointmentsIdConfirmMutationOptions<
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

export function getPutConsumerV1AppointmentsIdNoshowMutationKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/noshow', 'PUT'] as const
}

export function getPutConsumerV1AppointmentsIdNoshowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.appointments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumerV1AppointmentsIdNoshowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1
        .appointments(params)
        .noshow.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConsumerV1AppointmentsIdNoshow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']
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
  const mutationDefaults = getPutConsumerV1AppointmentsIdNoshowMutationOptions<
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

export function getPutConsumerV1AppointmentsIdRescheduleMutationKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/reschedule', 'PUT'] as const
}

export function getPutConsumerV1AppointmentsIdRescheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.appointments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumerV1AppointmentsIdRescheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1
        .appointments(params)
        .reschedule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConsumerV1AppointmentsIdReschedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']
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
  const mutationDefaults = getPutConsumerV1AppointmentsIdRescheduleMutationOptions<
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

export function getPutConsumerV1AppointmentsIdReserveMutationKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/reserve', 'PUT'] as const
}

export function getPutConsumerV1AppointmentsIdReserveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.appointments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumerV1AppointmentsIdReserveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1
        .appointments(params)
        .reserve.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConsumerV1AppointmentsIdReserve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']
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
  const mutationDefaults = getPutConsumerV1AppointmentsIdReserveMutationOptions<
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

export function getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'consumer',
    '/consumer/v1/availability/{serviceId}/{startDate}/{endDate}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey>
  >({
    queryKey: getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .availability(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1AvailabilityServiceIdStartDateEndDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1AvailabilityServiceIdStartDateEndDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1AvailabilityServiceIdStartDateEndDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1AvailabilityServiceIdStartDateEndDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'consumer',
    '/consumer/v1/availability/{serviceId}/{startDate}/{endDate}/days',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey>
  >({
    queryKey: getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .availability(params)(params2)(params3)
        .days.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1AvailabilityServiceIdStartDateEndDateDays<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumer.v1.availability>>
              >['days']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1AvailabilityServiceIdStartDateEndDateDays<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumer.v1.availability>>
              >['days']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['unavailable']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'consumer',
    '/consumer/v1/availability/{serviceId}/{startDate}/{endDate}/unavailable',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumer.v1.availability>>
        >['unavailable']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumer.v1.availability>>
        >['unavailable']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['unavailable']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.consumer.v1.availability>>
          >['unavailable']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey>
  >({
    queryKey: getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .availability(params)(params2)(params3)
        .unavailable.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumer.v1.availability>>
        >['unavailable']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumer.v1.availability>>
        >['unavailable']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumer.v1.availability>>
              >['unavailable']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumer.v1.availability>>
      >['unavailable']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumer.v1.availability>>
        >['unavailable']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumer.v1.availability>>
        >['unavailable']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.availability>[0],
  params2: Parameters<ReturnType<typeof client.consumer.v1.availability>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumer.v1.availability>>
              >['unavailable']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumer.v1.availability>>
      >['unavailable']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1CustomersQueryKey(
  options?: Parameters<typeof client.consumer.v1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers', keyArgs] as const
}

export function getConsumerV1CustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.consumer.v1.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1CustomersQueryKey>
  >({
    queryKey: getConsumerV1CustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1Customers<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1Customers<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConsumerV1CustomersMutationKey() {
  return ['consumer', '/consumer/v1/customers', 'POST'] as const
}

export function getPostConsumerV1CustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.consumer.v1.customers.post>[0]
      options?: Parameters<typeof client.consumer.v1.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumerV1CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConsumerV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.consumer.v1.customers.post>[0]
          options?: Parameters<typeof client.consumer.v1.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumerV1CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConsumerV1CustomersBookingfieldsQueryKey(
  options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/bookingfields', keyArgs] as const
}

export function getConsumerV1CustomersBookingfieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1CustomersBookingfieldsQueryKey>
  >({
    queryKey: getConsumerV1CustomersBookingfieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.customers.bookingfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1CustomersBookingfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersBookingfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1CustomersBookingfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1CustomersBookingfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersBookingfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1CustomersBookingfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1CustomersCountriesQueryKey() {
  return ['consumer', '/consumer/v1/customers/countries'] as const
}

export function getConsumerV1CustomersCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.consumer.v1.customers.countries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1CustomersCountriesQueryKey>
  >({
    queryKey: getConsumerV1CustomersCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.customers.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1CustomersCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1CustomersCountriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1CustomersCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1CustomersCountriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1CustomersCustomfieldsQueryKey(
  options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/customfields', keyArgs] as const
}

export function getConsumerV1CustomersCustomfieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1CustomersCustomfieldsQueryKey>
  >({
    queryKey: getConsumerV1CustomersCustomfieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.customers.customfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1CustomersCustomfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersCustomfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1CustomersCustomfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1CustomersCustomfields<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersCustomfieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1CustomersCustomfieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1CustomersStatesQueryKey(
  options?: Parameters<typeof client.consumer.v1.customers.states.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/states', keyArgs] as const
}

export function getConsumerV1CustomersStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.consumer.v1.customers.states.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1CustomersStatesQueryKey>
  >({
    queryKey: getConsumerV1CustomersStatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.customers.states.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1CustomersStates<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1CustomersStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1CustomersStates<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1CustomersStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConsumerV1CustomersIdQueryKey(
  params: Parameters<typeof client.consumer.v1.customers>[0],
) {
  return ['consumer', '/consumer/v1/customers/{id}', params] as const
}

export function getConsumerV1CustomersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1CustomersIdQueryKey>
  >({
    queryKey: getConsumerV1CustomersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1CustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1CustomersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1CustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1CustomersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1CustomersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConsumerV1CustomersIdMutationKey() {
  return ['consumer', '/consumer/v1/customers/{id}', 'PUT'] as const
}

export function getPutConsumerV1CustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConsumerV1CustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConsumerV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConsumerV1CustomersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConsumerV1CustomersIdMutationKey() {
  return ['consumer', '/consumer/v1/customers/{id}', 'DELETE'] as const
}

export function getDeleteConsumerV1CustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumer.v1.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConsumerV1CustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumer.v1.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConsumerV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConsumerV1CustomersIdMutationOptions<TError, TOnMutateResult>(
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

export function getConsumerV1LocationsQueryKey(
  options?: Parameters<typeof client.consumer.v1.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/locations', keyArgs] as const
}

export function getConsumerV1LocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.consumer.v1.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1LocationsQueryKey>
  >({
    queryKey: getConsumerV1LocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1Locations<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1Locations<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConsumerV1LocationsIdQueryKey(
  params: Parameters<typeof client.consumer.v1.locations>[0],
) {
  return ['consumer', '/consumer/v1/locations/{id}', params] as const
}

export function getConsumerV1LocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.locations>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1LocationsIdQueryKey>
  >({
    queryKey: getConsumerV1LocationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1LocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1LocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1LocationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1LocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1LocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1LocationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ResourcegroupsQueryKey(
  options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/resourcegroups', keyArgs] as const
}

export function getConsumerV1ResourcegroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ResourcegroupsQueryKey>
  >({
    queryKey: getConsumerV1ResourcegroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.resourcegroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1Resourcegroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcegroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1ResourcegroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1Resourcegroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcegroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1ResourcegroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConsumerV1ResourcegroupsIdQueryKey(
  params: Parameters<typeof client.consumer.v1.resourcegroups>[0],
) {
  return ['consumer', '/consumer/v1/resourcegroups/{id}', params] as const
}

export function getConsumerV1ResourcegroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resourcegroups>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ResourcegroupsIdQueryKey>
  >({
    queryKey: getConsumerV1ResourcegroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .resourcegroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ResourcegroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resourcegroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcegroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ResourcegroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ResourcegroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resourcegroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcegroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ResourcegroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ResourcesQueryKey(
  options?: Parameters<typeof client.consumer.v1.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/resources', keyArgs] as const
}

export function getConsumerV1ResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>['error'], null>,
>(options?: Parameters<typeof client.consumer.v1.resources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ResourcesQueryKey>
  >({
    queryKey: getConsumerV1ResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1Resources<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1ResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1Resources<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1ResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConsumerV1ResourcesIdQueryKey(
  params: Parameters<typeof client.consumer.v1.resources>[0],
) {
  return ['consumer', '/consumer/v1/resources/{id}', params] as const
}

export function getConsumerV1ResourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ResourcesIdQueryKey>
  >({
    queryKey: getConsumerV1ResourcesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ResourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ResourcesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ResourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ResourcesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ResourcesIdServicesQueryKey(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/resources/{id}/services', params, keyArgs] as const
}

export function getConsumerV1ResourcesIdServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ResourcesIdServicesQueryKey>
  >({
    queryKey: getConsumerV1ResourcesIdServicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .resources(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ResourcesIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcesIdServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ResourcesIdServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ResourcesIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ResourcesIdServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ResourcesIdServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ServicegroupsQueryKey(
  options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/servicegroups', keyArgs] as const
}

export function getConsumerV1ServicegroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>['error'], null>,
>(options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ServicegroupsQueryKey>
  >({
    queryKey: getConsumerV1ServicegroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.servicegroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1Servicegroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicegroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1ServicegroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1Servicegroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicegroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1ServicegroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConsumerV1ServicegroupsIdQueryKey(
  params: Parameters<typeof client.consumer.v1.servicegroups>[0],
) {
  return ['consumer', '/consumer/v1/servicegroups/{id}', params] as const
}

export function getConsumerV1ServicegroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.servicegroups>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.servicegroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ServicegroupsIdQueryKey>
  >({
    queryKey: getConsumerV1ServicegroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .servicegroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ServicegroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.servicegroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicegroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.servicegroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ServicegroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ServicegroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.servicegroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicegroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.servicegroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ServicegroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ServicesQueryKey(
  options?: Parameters<typeof client.consumer.v1.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services', keyArgs] as const
}

export function getConsumerV1ServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.services.get>>['error'], null>,
>(options?: Parameters<typeof client.consumer.v1.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ServicesQueryKey>
  >({
    queryKey: getConsumerV1ServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1Services<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.services.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConsumerV1ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConsumerV1Services<
  TData = Extract<
    Awaited<ReturnType<typeof client.consumer.v1.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.consumer.v1.services.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConsumerV1ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConsumerV1ServicesAllocationsIdQueryKey(
  params: Parameters<typeof client.consumer.v1.services.allocations>[0],
) {
  return ['consumer', '/consumer/v1/services/allocations/{id}', params] as const
}

export function getConsumerV1ServicesAllocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services.allocations>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services.allocations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ServicesAllocationsIdQueryKey>
  >({
    queryKey: getConsumerV1ServicesAllocationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1.services
        .allocations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ServicesAllocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services.allocations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesAllocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ServicesAllocationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ServicesAllocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services.allocations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesAllocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ServicesAllocationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ServicesIdQueryKey(
  params: Parameters<typeof client.consumer.v1.services>[0],
) {
  return ['consumer', '/consumer/v1/services/{id}', params] as const
}

export function getConsumerV1ServicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ServicesIdQueryKey>
  >({
    queryKey: getConsumerV1ServicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ServicesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ServicesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ServicesIdAllocationsQueryKey(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services/{id}/allocations', params, keyArgs] as const
}

export function getConsumerV1ServicesIdAllocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ServicesIdAllocationsQueryKey>
  >({
    queryKey: getConsumerV1ServicesIdAllocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .services(params)
        .allocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ServicesIdAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesIdAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ServicesIdAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ServicesIdAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesIdAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ServicesIdAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerV1ServicesIdResourcesQueryKey(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services/{id}/resources', params, keyArgs] as const
}

export function getConsumerV1ServicesIdResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerV1ServicesIdResourcesQueryKey>
  >({
    queryKey: getConsumerV1ServicesIdResourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.consumer.v1
        .services(params)
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerV1ServicesIdResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesIdResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerV1ServicesIdResourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerV1ServicesIdResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerV1ServicesIdResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerV1ServicesIdResourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
