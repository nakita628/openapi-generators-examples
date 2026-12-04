import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiOrdersExtendsearchOrdersKey() {
  return ['api', '/api/orders/extendsearch/orders', 'POST'] as const
}

export function usePostApiOrdersExtendsearchOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.orders.extendsearch.orders.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.extendsearch.orders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.orders.extendsearch.orders.post>[0]
      options: Parameters<typeof client.api.orders.extendsearch.orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersExtendsearchOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.extendsearch.orders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.orders.extendsearch.orders.post>[0]
        options: Parameters<typeof client.api.orders.extendsearch.orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.orders.extendsearch.orders.post>[0]
            options: Parameters<typeof client.api.orders.extendsearch.orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.extendsearch.orders.post(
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

export function getGetApiOrdersPvtDocumentOrderIdKey(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders/pvt/document/{orderId}', params, keyArgs] as const
}

export function useGetApiOrdersPvtDocumentOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersPvtDocumentOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.pvt.document(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrdersPvtDocumentOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersPvtDocumentOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.pvt.document(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersPvtDocumentOrderIdActionsStartHandlingKey() {
  return ['api', '/api/orders/pvt/document/{orderId}/actions/start-handling', 'POST'] as const
}

export function usePostApiOrdersPvtDocumentOrderIdActionsStartHandling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersPvtDocumentOrderIdActionsStartHandlingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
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
              ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.pvt
          .document(params)
          .actions['start-handling'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOrdersPvtDocumentOrderIdCancelKey() {
  return ['api', '/api/orders/pvt/document/{orderId}/cancel', 'POST'] as const
}

export function usePostApiOrdersPvtDocumentOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersPvtDocumentOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.pvt
          .document(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOrdersPvtDocumentOrderIdInvoicesKey() {
  return ['api', '/api/orders/pvt/document/{orderId}/invoices', 'POST'] as const
}

export function usePostApiOrdersPvtDocumentOrderIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersPvtDocumentOrderIdInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']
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
              ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.pvt
          .document(params)
          .invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentKey() {
  return [
    'api',
    '/api/orders/pvt/document/{orderId}/payment/{paymentId}/notify-payment',
    'POST',
  ] as const
}

export function usePostApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPayment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.orders.pvt.document>['payment']
        >['notify-payment']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  params2: Parameters<ReturnType<typeof client.api.orders.pvt.document>['payment']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.orders.pvt.document>['payment']
            >['notify-payment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.orders.pvt.document>['payment']
          >['notify-payment']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.orders.pvt.document>['payment']
          >['notify-payment']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.orders.pvt.document>['payment']
            >['notify-payment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.orders.pvt.document>['payment']
          >['notify-payment']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.orders.pvt.document>['payment']
          >['notify-payment']['post']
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
                ReturnType<typeof client.api.orders.pvt.document>['payment']
              >['notify-payment']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.orders.pvt.document>['payment']
              >['notify-payment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.pvt
          .document(params)
          .payment(params2)
          ['notify-payment'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
