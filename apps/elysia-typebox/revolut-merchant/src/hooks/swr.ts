import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiOrdersKey(options?: Parameters<typeof client.api.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders', keyArgs] as const
}

export function useGetApiOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersKey() {
  return ['api', '/api/orders', 'POST'] as const
}

export function usePostApiOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.orders.post>[0]
      options?: Parameters<typeof client.api.orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.orders.post>[0]
        options?: Parameters<typeof client.api.orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.orders.post>[0]
            options?: Parameters<typeof client.api.orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOrdersOrderIdKey(params: Parameters<typeof client.api.orders>[0]) {
  return ['api', '/api/orders/{order_id}', params] as const
}

export function useGetApiOrdersOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrdersOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiOrdersOrderIdKey() {
  return ['api', '/api/orders/{order_id}', 'PATCH'] as const
}

export function usePatchApiOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiOrdersOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOrdersOrderIdIncrementAuthorisationKey() {
  return ['api', '/api/orders/{order_id}/increment-authorisation', 'POST'] as const
}

export function usePostApiOrdersOrderIdIncrementAuthorisation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.orders>['increment-authorisation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersOrderIdIncrementAuthorisationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['increment-authorisation']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.orders>['increment-authorisation']['post']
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
              ReturnType<typeof client.api.orders>['increment-authorisation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.orders>['increment-authorisation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .orders(params)
          ['increment-authorisation'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOrdersOrderIdCaptureKey() {
  return ['api', '/api/orders/{order_id}/capture', 'POST'] as const
}

export function usePostApiOrdersOrderIdCapture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersOrderIdCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['capture']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['capture']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders(params).capture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOrdersOrderIdCancelKey() {
  return ['api', '/api/orders/{order_id}/cancel', 'POST'] as const
}

export function usePostApiOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOrdersOrderIdRefundKey() {
  return ['api', '/api/orders/{order_id}/refund', 'POST'] as const
}

export function usePostApiOrdersOrderIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersOrderIdRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['refund']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders(params).refund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOrdersOrderIdPaymentsKey(params: Parameters<typeof client.api.orders>[0]) {
  return ['api', '/api/orders/{order_id}/payments', params] as const
}

export function useGetApiOrdersOrderIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.orders>['payments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersOrderIdPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders(params).payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrdersOrderIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.orders>['payments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersOrderIdPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders(params).payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersOrderIdPaymentsKey() {
  return ['api', '/api/orders/{order_id}/payments', 'POST'] as const
}

export function usePostApiOrdersOrderIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersOrderIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['payments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders(params).payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCustomersKey(options?: Parameters<typeof client.api.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/customers', keyArgs] as const
}

export function useGetApiCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCustomersKey() {
  return ['api', '/api/customers', 'POST'] as const
}

export function usePostApiCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.customers.post>[0]
      options?: Parameters<typeof client.api.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.customers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.customers.post>[0]
        options?: Parameters<typeof client.api.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.customers.post>[0]
            options?: Parameters<typeof client.api.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCustomersCustomerIdKey(
  params: Parameters<typeof client.api.customers>[0],
) {
  return ['api', '/api/customers/{customer_id}', params] as const
}

export function useGetApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCustomersCustomerIdKey() {
  return ['api', '/api/customers/{customer_id}', 'DELETE'] as const
}

export function useDeleteApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.customers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiCustomersCustomerIdKey() {
  return ['api', '/api/customers/{customer_id}', 'PATCH'] as const
}

export function usePatchApiCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.customers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.customers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.customers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.customers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.customers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.customers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.customers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCustomersCustomerIdPaymentMethodsKey(
  params: Parameters<typeof client.api.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/customers/{customer_id}/payment-methods', params, keyArgs] as const
}

export function useGetApiCustomersCustomerIdPaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersCustomerIdPaymentMethodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .customers(params)
          ['payment-methods'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCustomersCustomerIdPaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.customers>['payment-methods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersCustomerIdPaymentMethodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .customers(params)
          ['payment-methods'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCustomersCustomerIdPaymentMethodsPaymentMethodIdKey(
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
) {
  return [
    'api',
    '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
    params,
    params2,
  ] as const
}

export function useGetApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersCustomerIdPaymentMethodsPaymentMethodIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .customers(params)
          ['payment-methods'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCustomersCustomerIdPaymentMethodsPaymentMethodIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .customers(params)
          ['payment-methods'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdKey() {
  return [
    'api',
    '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCustomersCustomerIdPaymentMethodsPaymentMethodIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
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
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .customers(params)
          ['payment-methods'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdKey() {
  return [
    'api',
    '/api/customers/{customer_id}/payment-methods/{payment_method_id}',
    'PATCH',
  ] as const
}

export function usePatchApiCustomersCustomerIdPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.customers>['payment-methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiCustomersCustomerIdPaymentMethodsPaymentMethodIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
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
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.customers>['payment-methods']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .customers(params)
          ['payment-methods'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDisputesKey(options?: Parameters<typeof client.api.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/disputes', keyArgs] as const
}

export function useGetApiDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDisputesDisputeIdKey(params: Parameters<typeof client.api.disputes>[0]) {
  return ['api', '/api/disputes/{dispute_id}', params] as const
}

export function useGetApiDisputesDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDisputesDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDisputesDisputeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDisputesDisputeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiDisputesDisputeIdAcceptKey() {
  return ['api', '/api/disputes/{dispute_id}/accept', 'POST'] as const
}

export function usePostApiDisputesDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDisputesDisputeIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.disputes>['accept']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.disputes(params).accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiDisputesDisputeIdEvidencesKey() {
  return ['api', '/api/disputes/{dispute_id}/evidences', 'POST'] as const
}

export function usePostApiDisputesDisputeIdEvidences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDisputesDisputeIdEvidencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['evidences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.disputes>['evidences']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .disputes(params)
          .evidences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiDisputesDisputeIdChallengeKey() {
  return ['api', '/api/disputes/{dispute_id}/challenge', 'POST'] as const
}

export function usePostApiDisputesDisputeIdChallenge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDisputesDisputeIdChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.disputes>['challenge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.disputes>['challenge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .disputes(params)
          .challenge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentsPaymentIdKey(params: Parameters<typeof client.api.payments>[0]) {
  return ['api', '/api/payments/{payment_id}', params] as const
}

export function useGetApiPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentsPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentsPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSubscriptionPlansKey(
  options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscription-plans', keyArgs] as const
}

export function useGetApiSubscriptionPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-plans'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptionPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['subscription-plans']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['subscription-plans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-plans'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSubscriptionPlansKey() {
  return ['api', '/api/subscription-plans', 'POST'] as const
}

export function usePostApiSubscriptionPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['subscription-plans']['post']>[0]
      options?: Parameters<(typeof client.api)['subscription-plans']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSubscriptionPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['subscription-plans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['subscription-plans']['post']>[0]
        options?: Parameters<(typeof client.api)['subscription-plans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['subscription-plans']['post']>[0]
            options?: Parameters<(typeof client.api)['subscription-plans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['subscription-plans'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSubscriptionPlansSubscriptionPlanIdKey(
  params: Parameters<(typeof client.api)['subscription-plans']>[0],
) {
  return ['api', '/api/subscription-plans/{subscription_plan_id}', params] as const
}

export function useGetApiSubscriptionPlansSubscriptionPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-plans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['subscription-plans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionPlansSubscriptionPlanIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-plans'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptionPlansSubscriptionPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-plans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['subscription-plans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionPlansSubscriptionPlanIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-plans'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSubscriptionsKey(
  options?: Parameters<typeof client.api.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscriptions', keyArgs] as const
}

export function useGetApiSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSubscriptionsKey() {
  return ['api', '/api/subscriptions', 'POST'] as const
}

export function usePostApiSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.subscriptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.subscriptions.post>[0]
      options?: Parameters<typeof client.api.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.subscriptions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.subscriptions.post>[0]
        options?: Parameters<typeof client.api.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.subscriptions.post>[0]
            options?: Parameters<typeof client.api.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSubscriptionsSubscriptionIdKey(
  params: Parameters<typeof client.api.subscriptions>[0],
) {
  return ['api', '/api/subscriptions/{subscription_id}', params] as const
}

export function useGetApiSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsSubscriptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiSubscriptionsSubscriptionIdKey() {
  return ['api', '/api/subscriptions/{subscription_id}', 'PATCH'] as const
}

export function usePatchApiSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.subscriptions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.subscriptions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSubscriptionsSubscriptionIdCancelKey() {
  return ['api', '/api/subscriptions/{subscription_id}/cancel', 'POST'] as const
}

export function usePostApiSubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSubscriptionsSubscriptionIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.subscriptions>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .subscriptions(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSubscriptionsSubscriptionIdChangePlanKey() {
  return ['api', '/api/subscriptions/{subscription_id}/change-plan', 'POST'] as const
}

export function usePostApiSubscriptionsSubscriptionIdChangePlan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSubscriptionsSubscriptionIdChangePlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.subscriptions>['change-plan']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.subscriptions>['change-plan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .subscriptions(params)
          ['change-plan'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSubscriptionsSubscriptionIdChangeRenewalDateKey() {
  return ['api', '/api/subscriptions/{subscription_id}/change-renewal-date', 'POST'] as const
}

export function usePostApiSubscriptionsSubscriptionIdChangeRenewalDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSubscriptionsSubscriptionIdChangeRenewalDateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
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
              ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.subscriptions>['change-renewal-date']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .subscriptions(params)
          ['change-renewal-date'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSubscriptionsSubscriptionIdCyclesKey(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscriptions/{subscription_id}/cycles', params, keyArgs] as const
}

export function useGetApiSubscriptionsSubscriptionIdCycles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsSubscriptionIdCyclesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subscriptions(params).cycles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptionsSubscriptionIdCycles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsSubscriptionIdCyclesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.subscriptions(params).cycles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSubscriptionsSubscriptionIdCyclesCycleIdKey(
  params: Parameters<typeof client.api.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
) {
  return ['api', '/api/subscriptions/{subscription_id}/cycles/{cycle_id}', params, params2] as const
}

export function useGetApiSubscriptionsSubscriptionIdCyclesCycleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsSubscriptionIdCyclesCycleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .subscriptions(params)
          .cycles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptionsSubscriptionIdCyclesCycleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.subscriptions>['cycles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionsSubscriptionIdCyclesCycleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.subscriptions>['cycles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .subscriptions(params)
          .cycles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiSubscriptionUsagesKey(
  options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/subscription-usages', keyArgs] as const
}

export function useGetApiSubscriptionUsages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionUsagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-usages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptionUsages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['subscription-usages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionUsagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['subscription-usages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-usages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSubscriptionUsagesKey() {
  return ['api', '/api/subscription-usages', 'POST'] as const
}

export function usePostApiSubscriptionUsages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['subscription-usages']['post']>[0]
      options: Parameters<(typeof client.api)['subscription-usages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSubscriptionUsagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['subscription-usages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['subscription-usages']['post']>[0]
        options: Parameters<(typeof client.api)['subscription-usages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['subscription-usages']['post']>[0]
            options: Parameters<(typeof client.api)['subscription-usages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['subscription-usages'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSubscriptionUsagesUsageIdKey(
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
) {
  return ['api', '/api/subscription-usages/{usage_id}', params] as const
}

export function useGetApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionUsagesUsageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-usages'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSubscriptionUsagesUsageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['subscription-usages'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSubscriptionUsagesUsageIdKey() {
  return ['api', '/api/subscription-usages/{usage_id}', 'DELETE'] as const
}

export function useDeleteApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSubscriptionUsagesUsageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['subscription-usages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['subscription-usages'](params).delete(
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

export function getPatchApiSubscriptionUsagesUsageIdKey() {
  return ['api', '/api/subscription-usages/{usage_id}', 'PATCH'] as const
}

export function usePatchApiSubscriptionUsagesUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['subscription-usages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSubscriptionUsagesUsageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['subscription-usages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['subscription-usages']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['subscription-usages'](params).patch(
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

export function getGetApiPayoutsKey(options?: Parameters<typeof client.api.payouts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payouts', keyArgs] as const
}

export function useGetApiPayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payouts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payouts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPayoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payouts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payouts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPayoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.payouts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPayoutsPayoutIdKey(params: Parameters<typeof client.api.payouts>[0]) {
  return ['api', '/api/payouts/{payout_id}', params] as const
}

export function useGetApiPayoutsPayoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPayoutsPayoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPayoutsPayoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPayoutsPayoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiReportRunsKey() {
  return ['api', '/api/report-runs', 'POST'] as const
}

export function usePostApiReportRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['report-runs']['post']>[0]
      options?: Parameters<(typeof client.api)['report-runs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiReportRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['report-runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['report-runs']['post']>[0]
        options?: Parameters<(typeof client.api)['report-runs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['report-runs']['post']>[0]
            options?: Parameters<(typeof client.api)['report-runs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['report-runs'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiReportRunsReportRunIdKey(
  params: Parameters<(typeof client.api)['report-runs']>[0],
) {
  return ['api', '/api/report-runs/{report_run_id}', params] as const
}

export function useGetApiReportRunsReportRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportRunsReportRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['report-runs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReportRunsReportRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportRunsReportRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['report-runs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiReportRunsReportRunIdFileKey(
  params: Parameters<(typeof client.api)['report-runs']>[0],
) {
  return ['api', '/api/report-runs/{report_run_id}/file', params] as const
}

export function useGetApiReportRunsReportRunIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportRunsReportRunIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['report-runs'](params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReportRunsReportRunIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['report-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['report-runs']>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReportRunsReportRunIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['report-runs']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['report-runs'](params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiWebhooksKey() {
  return ['api', '/api/webhooks'] as const
}

export function useGetApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiWebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiWebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiWebhooksKey() {
  return ['api', '/api/webhooks', 'POST'] as const
}

export function usePostApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.webhooks.post>[0]
      options?: Parameters<typeof client.api.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.webhooks.post>[0]
        options?: Parameters<typeof client.api.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.webhooks.post>[0]
            options?: Parameters<typeof client.api.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiWebhooksWebhookIdKey(params: Parameters<typeof client.api.webhooks>[0]) {
  return ['api', '/api/webhooks/{webhook_id}', params] as const
}

export function useGetApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiWebhooksWebhookIdKey() {
  return ['api', '/api/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiWebhooksWebhookIdKey() {
  return ['api', '/api/webhooks/{webhook_id}', 'PATCH'] as const
}

export function usePatchApiWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.webhooks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiWebhooksWebhookIdRotateSigningSecretKey() {
  return ['api', '/api/webhooks/{webhook_id}/rotate-signing-secret', 'POST'] as const
}

export function usePostApiWebhooksWebhookIdRotateSigningSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiWebhooksWebhookIdRotateSigningSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']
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
              ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.webhooks>['rotate-signing-secret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .webhooks(params)
          ['rotate-signing-secret'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiApplePayDomainsRegisterKey() {
  return ['api', '/api/apple-pay/domains/register', 'POST'] as const
}

export function usePostApiApplePayDomainsRegister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[0]
      options?: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplePayDomainsRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['register']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[0]
        options?: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[0]
            options?: Parameters<(typeof client.api)['apple-pay']['domains']['register']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['apple-pay'].domains.register.post(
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

export function getPostApiApplePayDomainsUnregisterKey() {
  return ['api', '/api/apple-pay/domains/unregister', 'POST'] as const
}

export function usePostApiApplePayDomainsUnregister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[0]
      options?: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiApplePayDomainsUnregisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['apple-pay']['domains']['unregister']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[0]
        options?: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['apple-pay']['domains']['unregister']['post']>[0]
            options?: Parameters<
              (typeof client.api)['apple-pay']['domains']['unregister']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['apple-pay'].domains.unregister.post(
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

export function getGetApiSynchronousWebhooksKey() {
  return ['api', '/api/synchronous-webhooks'] as const
}

export function useGetApiSynchronousWebhooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSynchronousWebhooksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['synchronous-webhooks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSynchronousWebhooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['synchronous-webhooks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSynchronousWebhooksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['synchronous-webhooks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiSynchronousWebhooksKey() {
  return ['api', '/api/synchronous-webhooks', 'POST'] as const
}

export function usePostApiSynchronousWebhooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[0]
      options?: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSynchronousWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['synchronous-webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[0]
        options?: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[0]
            options?: Parameters<(typeof client.api)['synchronous-webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['synchronous-webhooks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiSynchronousWebhooksSynchronousWebhookIdKey() {
  return ['api', '/api/synchronous-webhooks/{synchronous_webhook_id}', 'DELETE'] as const
}

export function useDeleteApiSynchronousWebhooksSynchronousWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['synchronous-webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSynchronousWebhooksSynchronousWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['synchronous-webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['synchronous-webhooks'](params).delete(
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

export function getGetApiLocationsKey(options?: Parameters<typeof client.api.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/locations', keyArgs] as const
}

export function useGetApiLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLocationsKey() {
  return ['api', '/api/locations', 'POST'] as const
}

export function usePostApiLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.locations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.locations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.locations.post>[0]
      options?: Parameters<typeof client.api.locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.locations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.locations.post>[0]
        options?: Parameters<typeof client.api.locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.locations.post>[0]
            options?: Parameters<typeof client.api.locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLocationsLocationIdKey(
  params: Parameters<typeof client.api.locations>[0],
) {
  return ['api', '/api/locations/{location_id}', params] as const
}

export function useGetApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLocationsLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLocationsLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLocationsLocationIdKey() {
  return ['api', '/api/locations/{location_id}', 'DELETE'] as const
}

export function useDeleteApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.locations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.locations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLocationsLocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.locations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.locations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.locations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.locations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.locations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLocationsLocationIdKey() {
  return ['api', '/api/locations/{location_id}', 'PATCH'] as const
}

export function usePatchApiLocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.locations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.locations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLocationsLocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.locations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.locations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.locations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.locations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.locations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.locations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTerminalsKey(options?: Parameters<typeof client.api.terminals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/terminals', keyArgs] as const
}

export function useGetApiTerminals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.terminals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.terminals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTerminalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.terminals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTerminals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.terminals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.terminals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTerminalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.terminals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.terminals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersOrderIdPaymentIntentsKey() {
  return ['api', '/api/orders/{order_id}/payment-intents', 'POST'] as const
}

export function usePostApiOrdersOrderIdPaymentIntents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersOrderIdPaymentIntentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders>['payment-intents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.orders>['payment-intents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .orders(params)
          ['payment-intents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentIntentsPaymentIntentIdKey(
  params: Parameters<(typeof client.api)['payment-intents']>[0],
) {
  return ['api', '/api/payment-intents/{payment_intent_id}', params] as const
}

export function useGetApiPaymentIntentsPaymentIntentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['payment-intents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentIntentsPaymentIntentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['payment-intents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentIntentsPaymentIntentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['payment-intents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentIntentsPaymentIntentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['payment-intents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPaymentIntentsPaymentIntentIdCancelKey() {
  return ['api', '/api/payment-intents/{payment_intent_id}/cancel', 'POST'] as const
}

export function usePostApiPaymentIntentsPaymentIntentIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['payment-intents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPaymentIntentsPaymentIntentIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']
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
              ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['payment-intents']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['payment-intents'](params).cancel.post(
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
