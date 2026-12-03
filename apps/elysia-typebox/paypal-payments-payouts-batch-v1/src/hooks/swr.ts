import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1PaymentsPayoutsKey() {
  return ['v1', '/v1/payments/payouts', 'POST'] as const
}

export function usePostV1PaymentsPayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.payouts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.payments.payouts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.payments.payouts.post>[0]
      options?: Parameters<typeof client.v1.payments.payouts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentsPayoutsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.payments.payouts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.payments.payouts.post>[0]
        options?: Parameters<typeof client.v1.payments.payouts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.payments.payouts.post>[0]
            options?: Parameters<typeof client.v1.payments.payouts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.payments.payouts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PaymentsPayoutsIdKey(
  params: Parameters<typeof client.v1.payments.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments/payouts/{id}', params, keyArgs] as const
}

export function useGetV1PaymentsPayoutsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments.payouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsPayoutsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments.payouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentsPayoutsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments.payouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsPayoutsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments.payouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PaymentsPayoutsItemPayoutItemIdKey(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
) {
  return ['v1', '/v1/payments/payouts-item/{payout_item_id}', params] as const
}

export function useGetV1PaymentsPayoutsItemPayoutItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsPayoutsItemPayoutItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments['payouts-item'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PaymentsPayoutsItemPayoutItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PaymentsPayoutsItemPayoutItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.payments['payouts-item'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PaymentsPayoutsItemPayoutItemIdCancelKey() {
  return ['v1', '/v1/payments/payouts-item/{payout_item_id}/cancel', 'POST'] as const
}

export function usePostV1PaymentsPayoutsItemPayoutItemIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PaymentsPayoutsItemPayoutItemIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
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
              ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.payments['payouts-item'](params).cancel.post(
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
