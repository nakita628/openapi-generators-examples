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

export function getConsumerKey() {
  return ['consumer'] as const
}

export function getConsumerV1AppointmentsQueryKey(
  options?: Parameters<typeof client.consumer.v1.appointments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments', keyArgs] as const
}

export function getConsumerV1AppointmentsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.appointments.get>[0],
) {
  return {
    queryKey: getConsumerV1AppointmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.appointments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1AppointmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.appointments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1AppointmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.appointments.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getConsumerV1AppointmentsBookingfieldsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0],
) {
  return {
    queryKey: getConsumerV1AppointmentsBookingfieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.appointments.bookingfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1AppointmentsBookingfieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConsumerV1AppointmentsBookingfieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.appointments.bookingfields.get({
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

export function getConsumerV1AppointmentsCustomfieldsQueryKey(
  options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments/customfields', keyArgs] as const
}

export function getConsumerV1AppointmentsCustomfieldsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0],
) {
  return {
    queryKey: getConsumerV1AppointmentsCustomfieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.appointments.customfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1AppointmentsCustomfieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConsumerV1AppointmentsCustomfieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.appointments.customfields.get({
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

export function getConsumerV1AppointmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
) {
  return ['consumer', '/consumer/v1/appointments/{id}', toValue(params)] as const
}

export function getConsumerV1AppointmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1AppointmentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .appointments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1AppointmentsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1AppointmentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .appointments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>) {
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
      const { data, error } = await client.consumer.v1
        .appointments(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>) {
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
      const { data, error } = await client.consumer.v1
        .appointments(toValue(params))
        .book.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['book']['put']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>) {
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
        .appointments(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>) {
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
        .appointments(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>) {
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
        .appointments(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>) {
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
        .appointments(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>) {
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
        .appointments(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'consumer',
    '/consumer/v1/availability/{serviceId}/{startDate}/{endDate}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .availability(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConsumerV1AvailabilityServiceIdStartDateEndDateQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .availability(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'consumer',
    '/consumer/v1/availability/{serviceId}/{startDate}/{endDate}/days',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .availability(toValue(params))(toValue(params2))(toValue(params3))
        .days.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConsumerV1AvailabilityServiceIdStartDateEndDateDaysQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .availability(toValue(params))(toValue(params2))(toValue(params3))
          .days.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['unavailable']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'consumer',
    '/consumer/v1/availability/{serviceId}/{startDate}/{endDate}/unavailable',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['unavailable']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .availability(toValue(params))(toValue(params2))(toValue(params3))
        .unavailable.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.consumer.v1.availability>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .availability(toValue(params))(toValue(params2))(toValue(params3))
          .unavailable.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConsumerV1CustomersQueryOptions(
  options?: Parameters<typeof client.consumer.v1.customers.get>[0],
) {
  return {
    queryKey: getConsumerV1CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.customers.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getConsumerV1CustomersBookingfieldsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0],
) {
  return {
    queryKey: getConsumerV1CustomersBookingfieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.customers.bookingfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1CustomersBookingfieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConsumerV1CustomersBookingfieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.customers.bookingfields.get({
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

export function getConsumerV1CustomersCountriesQueryKey() {
  return ['consumer', '/consumer/v1/customers/countries'] as const
}

export function getConsumerV1CustomersCountriesQueryOptions(
  options?: Parameters<typeof client.consumer.v1.customers.countries.get>[0],
) {
  return {
    queryKey: getConsumerV1CustomersCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.customers.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1CustomersCountriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConsumerV1CustomersCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.customers.countries.get({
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

export function getConsumerV1CustomersCustomfieldsQueryKey(
  options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/customfields', keyArgs] as const
}

export function getConsumerV1CustomersCustomfieldsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0],
) {
  return {
    queryKey: getConsumerV1CustomersCustomfieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.customers.customfields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1CustomersCustomfieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConsumerV1CustomersCustomfieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.customers.customfields.get({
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

export function getConsumerV1CustomersStatesQueryKey(
  options?: Parameters<typeof client.consumer.v1.customers.states.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/states', keyArgs] as const
}

export function getConsumerV1CustomersStatesQueryOptions(
  options?: Parameters<typeof client.consumer.v1.customers.states.get>[0],
) {
  return {
    queryKey: getConsumerV1CustomersStatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.customers.states.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1CustomersStatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.customers.states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1CustomersStatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.customers.states.get({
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

export function getConsumerV1CustomersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.customers>[0]>,
) {
  return ['consumer', '/consumer/v1/customers/{id}', toValue(params)] as const
}

export function getConsumerV1CustomersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1CustomersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1CustomersIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1CustomersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.customers>[0]>) {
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
      const { data, error } = await client.consumer.v1.customers(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.customers>[0]>) {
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
      const { data, error } = await client.consumer.v1
        .customers(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getConsumerV1LocationsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.locations.get>[0],
) {
  return {
    queryKey: getConsumerV1LocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1LocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1LocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.locations.get({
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

export function getConsumerV1LocationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.locations>[0]>,
) {
  return ['consumer', '/consumer/v1/locations/{id}', toValue(params)] as const
}

export function getConsumerV1LocationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.locations>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1LocationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .locations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1LocationsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1LocationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .locations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConsumerV1ResourcegroupsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0],
) {
  return {
    queryKey: getConsumerV1ResourcegroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.resourcegroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ResourcegroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1ResourcegroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.resourcegroups.get({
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

export function getConsumerV1ResourcegroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resourcegroups>[0]>,
) {
  return ['consumer', '/consumer/v1/resourcegroups/{id}', toValue(params)] as const
}

export function getConsumerV1ResourcegroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resourcegroups>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ResourcegroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .resourcegroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resourcegroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ResourcegroupsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ResourcegroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .resourcegroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConsumerV1ResourcesQueryOptions(
  options?: Parameters<typeof client.consumer.v1.resources.get>[0],
) {
  return {
    queryKey: getConsumerV1ResourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1ResourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.resources.get({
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

export function getConsumerV1ResourcesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resources>[0]>,
) {
  return ['consumer', '/consumer/v1/resources/{id}', toValue(params)] as const
}

export function getConsumerV1ResourcesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ResourcesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .resources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ResourcesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ResourcesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .resources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConsumerV1ResourcesIdServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/resources/{id}/services', toValue(params), keyArgs] as const
}

export function getConsumerV1ResourcesIdServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ResourcesIdServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .resources(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ResourcesIdServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ResourcesIdServicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .resources(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConsumerV1ServicegroupsQueryOptions(
  options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0],
) {
  return {
    queryKey: getConsumerV1ServicegroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.servicegroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ServicegroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1ServicegroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.servicegroups.get({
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

export function getConsumerV1ServicegroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.servicegroups>[0]>,
) {
  return ['consumer', '/consumer/v1/servicegroups/{id}', toValue(params)] as const
}

export function getConsumerV1ServicegroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.servicegroups>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.servicegroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ServicegroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .servicegroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.servicegroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ServicegroupsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ServicegroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .servicegroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getConsumerV1ServicesQueryOptions(
  options?: Parameters<typeof client.consumer.v1.services.get>[0],
) {
  return {
    queryKey: getConsumerV1ServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.consumer.v1.services.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.consumer.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConsumerV1ServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.services.get({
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

export function getConsumerV1ServicesAllocationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services.allocations>[0]>,
) {
  return ['consumer', '/consumer/v1/services/allocations/{id}', toValue(params)] as const
}

export function getConsumerV1ServicesAllocationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services.allocations>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.services.allocations>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ServicesAllocationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1.services
        .allocations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services.allocations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ServicesAllocationsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ServicesAllocationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1.services
          .allocations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConsumerV1ServicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
) {
  return ['consumer', '/consumer/v1/services/{id}', toValue(params)] as const
}

export function getConsumerV1ServicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ServicesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ServicesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ServicesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConsumerV1ServicesIdAllocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services/{id}/allocations', toValue(params), keyArgs] as const
}

export function getConsumerV1ServicesIdAllocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ServicesIdAllocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .services(toValue(params))
        .allocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ServicesIdAllocationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ServicesIdAllocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .services(toValue(params))
          .allocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConsumerV1ServicesIdResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services/{id}/resources', toValue(params), keyArgs] as const
}

export function getConsumerV1ServicesIdResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0],
) {
  return {
    queryKey: computed(() => getConsumerV1ServicesIdResourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.consumer.v1
        .services(toValue(params))
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.consumer.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerV1ServicesIdResourcesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConsumerV1ServicesIdResourcesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.consumer.v1
          .services(toValue(params))
          .resources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
