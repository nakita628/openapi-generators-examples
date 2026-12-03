import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getConsumerKey() {
  return ['consumer'] as const
}

export function getGetConsumerV1AppointmentsKey(
  options?: Parameters<typeof client.consumer.v1.appointments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments', keyArgs] as const
}

export function useGetConsumerV1Appointments<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.appointments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.appointments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1Appointments<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.appointments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.appointments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.appointments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConsumerV1AppointmentsKey() {
  return ['consumer', '/consumer/v1/appointments', 'POST'] as const
}

export function usePostConsumerV1Appointments<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.appointments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.consumer.v1.appointments.post>[0]
      options?: Parameters<typeof client.consumer.v1.appointments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumerV1AppointmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.appointments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.consumer.v1.appointments.post>[0]
        options?: Parameters<typeof client.consumer.v1.appointments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.consumer.v1.appointments.post>[0]
            options?: Parameters<typeof client.consumer.v1.appointments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1.appointments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumerV1AppointmentsBookingfieldsKey(
  options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments/bookingfields', keyArgs] as const
}

export function useGetConsumerV1AppointmentsBookingfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsBookingfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.consumer.v1.appointments.bookingfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1AppointmentsBookingfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.appointments.bookingfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsBookingfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.appointments.bookingfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.consumer.v1.appointments.bookingfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1AppointmentsCustomfieldsKey(
  options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/appointments/customfields', keyArgs] as const
}

export function useGetConsumerV1AppointmentsCustomfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsCustomfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.consumer.v1.appointments.customfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1AppointmentsCustomfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.appointments.customfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsCustomfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.appointments.customfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.consumer.v1.appointments.customfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1AppointmentsIdKey(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
) {
  return ['consumer', '/consumer/v1/appointments/{id}', params] as const
}

export function useGetConsumerV1AppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.appointments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1AppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AppointmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.appointments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConsumerV1AppointmentsIdKey() {
  return ['consumer', '/consumer/v1/appointments/{id}', 'DELETE'] as const
}

export function useDeleteConsumerV1AppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConsumerV1AppointmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .appointments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConsumerV1AppointmentsIdBookKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/book', 'PUT'] as const
}

export function usePutConsumerV1AppointmentsIdBook<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumerV1AppointmentsIdBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['book']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['book']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .appointments(params)
          .book.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConsumerV1AppointmentsIdCancelKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/cancel', 'PUT'] as const
}

export function usePutConsumerV1AppointmentsIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumerV1AppointmentsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']>[1]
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
              ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['cancel']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .appointments(params)
          .cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConsumerV1AppointmentsIdConfirmKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/confirm', 'PUT'] as const
}

export function usePutConsumerV1AppointmentsIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumerV1AppointmentsIdConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']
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
              ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['confirm']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .appointments(params)
          .confirm.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConsumerV1AppointmentsIdNoshowKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/noshow', 'PUT'] as const
}

export function usePutConsumerV1AppointmentsIdNoshow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumerV1AppointmentsIdNoshowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['noshow']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .appointments(params)
          .noshow.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConsumerV1AppointmentsIdRescheduleKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/reschedule', 'PUT'] as const
}

export function usePutConsumerV1AppointmentsIdReschedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumerV1AppointmentsIdRescheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']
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
              ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['reschedule']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .appointments(params)
          .reschedule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConsumerV1AppointmentsIdReserveKey() {
  return ['consumer', '/consumer/v1/appointments/{id}/reserve', 'PUT'] as const
}

export function usePutConsumerV1AppointmentsIdReserve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.appointments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumerV1AppointmentsIdReserveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']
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
              ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.consumer.v1.appointments>['reserve']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .appointments(params)
          .reserve.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumerV1AvailabilityServiceIdStartDateEndDateKey(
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

export function useGetConsumerV1AvailabilityServiceIdStartDateEndDate<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AvailabilityServiceIdStartDateEndDateKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .availability(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1AvailabilityServiceIdStartDateEndDate<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AvailabilityServiceIdStartDateEndDateKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .availability(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1AvailabilityServiceIdStartDateEndDateDaysKey(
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

export function useGetConsumerV1AvailabilityServiceIdStartDateEndDateDays<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AvailabilityServiceIdStartDateEndDateDaysKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .availability(params)(params2)(params3)
          .days.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1AvailabilityServiceIdStartDateEndDateDays<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.consumer.v1.availability>>>['days']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AvailabilityServiceIdStartDateEndDateDaysKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .availability(params)(params2)(params3)
          .days.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableKey(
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

export function useGetConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumer.v1.availability>>
      >['unavailable']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .availability(params)(params2)(params3)
          .unavailable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumer.v1.availability>>
      >['unavailable']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1AvailabilityServiceIdStartDateEndDateUnavailableKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .availability(params)(params2)(params3)
          .unavailable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1CustomersKey(
  options?: Parameters<typeof client.consumer.v1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers', keyArgs] as const
}

export function useGetConsumerV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConsumerV1CustomersKey() {
  return ['consumer', '/consumer/v1/customers', 'POST'] as const
}

export function usePostConsumerV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.consumer.v1.customers.post>[0]
      options?: Parameters<typeof client.consumer.v1.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConsumerV1CustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.consumer.v1.customers.post>[0]
        options?: Parameters<typeof client.consumer.v1.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.consumer.v1.customers.post>[0]
            options?: Parameters<typeof client.consumer.v1.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumerV1CustomersBookingfieldsKey(
  options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/bookingfields', keyArgs] as const
}

export function useGetConsumerV1CustomersBookingfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersBookingfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.bookingfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1CustomersBookingfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.bookingfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersBookingfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.bookingfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.bookingfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1CustomersCountriesKey() {
  return ['consumer', '/consumer/v1/customers/countries'] as const
}

export function useGetConsumerV1CustomersCountries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1CustomersCountries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1CustomersCustomfieldsKey(
  options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/customfields', keyArgs] as const
}

export function useGetConsumerV1CustomersCustomfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersCustomfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.customfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1CustomersCustomfields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.customfields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersCustomfieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.customfields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.customfields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1CustomersStatesKey(
  options?: Parameters<typeof client.consumer.v1.customers.states.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/customers/states', keyArgs] as const
}

export function useGetConsumerV1CustomersStates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.states.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersStatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1CustomersStates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.customers.states.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersStatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.customers.states.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers.states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1CustomersIdKey(
  params: Parameters<typeof client.consumer.v1.customers>[0],
) {
  return ['consumer', '/consumer/v1/customers/{id}', params] as const
}

export function useGetConsumerV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1CustomersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutConsumerV1CustomersIdKey() {
  return ['consumer', '/consumer/v1/customers/{id}', 'PUT'] as const
}

export function usePutConsumerV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConsumerV1CustomersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .customers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConsumerV1CustomersIdKey() {
  return ['consumer', '/consumer/v1/customers/{id}', 'DELETE'] as const
}

export function useDeleteConsumerV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConsumerV1CustomersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.consumer.v1.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.consumer.v1
          .customers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumerV1LocationsKey(
  options?: Parameters<typeof client.consumer.v1.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/locations', keyArgs] as const
}

export function useGetConsumerV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.locations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1LocationsIdKey(
  params: Parameters<typeof client.consumer.v1.locations>[0],
) {
  return ['consumer', '/consumer/v1/locations/{id}', params] as const
}

export function useGetConsumerV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1LocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1LocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ResourcegroupsKey(
  options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/resourcegroups', keyArgs] as const
}

export function useGetConsumerV1Resourcegroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resourcegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1Resourcegroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.resourcegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.resourcegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resourcegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ResourcegroupsIdKey(
  params: Parameters<typeof client.consumer.v1.resourcegroups>[0],
) {
  return ['consumer', '/consumer/v1/resourcegroups/{id}', params] as const
}

export function useGetConsumerV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resourcegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resourcegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resourcegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resourcegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ResourcesKey(
  options?: Parameters<typeof client.consumer.v1.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/resources', keyArgs] as const
}

export function useGetConsumerV1Resources<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1Resources<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ResourcesIdKey(
  params: Parameters<typeof client.consumer.v1.resources>[0],
) {
  return ['consumer', '/consumer/v1/resources/{id}', params] as const
}

export function useGetConsumerV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ResourcesIdServicesKey(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/resources/{id}/services', params, keyArgs] as const
}

export function useGetConsumerV1ResourcesIdServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcesIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .resources(params)
          .services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ResourcesIdServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.resources>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ResourcesIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.resources>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .resources(params)
          .services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ServicegroupsKey(
  options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/servicegroups', keyArgs] as const
}

export function useGetConsumerV1Servicegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.servicegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1Servicegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.servicegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumer.v1.servicegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.servicegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ServicegroupsIdKey(
  params: Parameters<typeof client.consumer.v1.servicegroups>[0],
) {
  return ['consumer', '/consumer/v1/servicegroups/{id}', params] as const
}

export function useGetConsumerV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.servicegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.servicegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.servicegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.servicegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.servicegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.servicegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ServicesKey(
  options?: Parameters<typeof client.consumer.v1.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services', keyArgs] as const
}

export function useGetConsumerV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.consumer.v1.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.consumer.v1.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.consumer.v1.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.consumer.v1.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.consumer.v1.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ServicesAllocationsIdKey(
  params: Parameters<typeof client.consumer.v1.services.allocations>[0],
) {
  return ['consumer', '/consumer/v1/services/allocations/{id}', params] as const
}

export function useGetConsumerV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.services
          .allocations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.services
          .allocations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ServicesIdKey(
  params: Parameters<typeof client.consumer.v1.services>[0],
) {
  return ['consumer', '/consumer/v1/services/{id}', params] as const
}

export function useGetConsumerV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ServicesIdAllocationsKey(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services/{id}/allocations', params, keyArgs] as const
}

export function useGetConsumerV1ServicesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesIdAllocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .services(params)
          .allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ServicesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesIdAllocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .services(params)
          .allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumerV1ServicesIdResourcesKey(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer', '/consumer/v1/services/{id}/resources', params, keyArgs] as const
}

export function useGetConsumerV1ServicesIdResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesIdResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .services(params)
          .resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumerV1ServicesIdResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumer.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.consumer.v1.services>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumerV1ServicesIdResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.consumer.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumer.v1
          .services(params)
          .resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
