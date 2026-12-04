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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiOrdersExtendsearchOrdersMutationKey() {
  return ['api', '/api/orders/extendsearch/orders', 'POST'] as const
}

export function getPostApiOrdersExtendsearchOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.orders.extendsearch.orders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.extendsearch.orders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.orders.extendsearch.orders.post>[0]
      options: Parameters<typeof client.api.orders.extendsearch.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersExtendsearchOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.extendsearch.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersExtendsearchOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.orders.extendsearch.orders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.orders.extendsearch.orders.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.orders.extendsearch.orders.post>[0]
          options: Parameters<typeof client.api.orders.extendsearch.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOrdersExtendsearchOrdersMutationOptions<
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

export function getApiOrdersPvtDocumentOrderIdQueryKey(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders/pvt/document/{orderId}', params, keyArgs] as const
}

export function getApiOrdersPvtDocumentOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrdersPvtDocumentOrderIdQueryKey>
  >({
    queryKey: getApiOrdersPvtDocumentOrderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.orders.pvt
        .document(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrdersPvtDocumentOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersPvtDocumentOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiOrdersPvtDocumentOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiOrdersPvtDocumentOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrdersPvtDocumentOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiOrdersPvtDocumentOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiOrdersPvtDocumentOrderIdActionsStartHandlingMutationKey() {
  return ['api', '/api/orders/pvt/document/{orderId}/actions/start-handling', 'POST'] as const
}

export function getPostApiOrdersPvtDocumentOrderIdActionsStartHandlingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.orders.pvt.document>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersPvtDocumentOrderIdActionsStartHandlingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.pvt
        .document(params)
        .actions['start-handling'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.orders.pvt.document>['actions']['start-handling']['post']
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
  const mutationDefaults = getPostApiOrdersPvtDocumentOrderIdActionsStartHandlingMutationOptions<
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

export function getPostApiOrdersPvtDocumentOrderIdCancelMutationKey() {
  return ['api', '/api/orders/pvt/document/{orderId}/cancel', 'POST'] as const
}

export function getPostApiOrdersPvtDocumentOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.orders.pvt.document>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersPvtDocumentOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.pvt
        .document(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersPvtDocumentOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.api.orders.pvt.document>['cancel']['post']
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
  const mutationDefaults = getPostApiOrdersPvtDocumentOrderIdCancelMutationOptions<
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

export function getPostApiOrdersPvtDocumentOrderIdInvoicesMutationKey() {
  return ['api', '/api/orders/pvt/document/{orderId}/invoices', 'POST'] as const
}

export function getPostApiOrdersPvtDocumentOrderIdInvoicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.orders.pvt.document>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersPvtDocumentOrderIdInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.pvt
        .document(params)
        .invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersPvtDocumentOrderIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.api.orders.pvt.document>['invoices']['post']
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
  const mutationDefaults = getPostApiOrdersPvtDocumentOrderIdInvoicesMutationOptions<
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

export function getPostApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentMutationKey() {
  return [
    'api',
    '/api/orders/pvt/document/{orderId}/payment/{paymentId}/notify-payment',
    'POST',
  ] as const
}

export function getPostApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  params2: Parameters<ReturnType<typeof client.api.orders.pvt.document>['payment']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.pvt
        .document(params)
        .payment(params2)
        ['notify-payment'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.orders.pvt.document>[0],
  params2: Parameters<ReturnType<typeof client.api.orders.pvt.document>['payment']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentMutationOptions<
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
