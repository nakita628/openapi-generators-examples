import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getShipmentKey() {
  return ['shipment'] as const
}

export function getShippingQuoteKey() {
  return ['shipping_quote'] as const
}

export function getPostShipmentCreateFromShippingQuoteMutationKey() {
  return ['shipment', '/shipment/create_from_shipping_quote', 'POST'] as const
}

export function getPostShipmentCreateFromShippingQuoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shipment.create_from_shipping_quote.post>[0]
      options?: Parameters<typeof client.shipment.create_from_shipping_quote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShipmentCreateFromShippingQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipment.create_from_shipping_quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShipmentCreateFromShippingQuote<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shipment.create_from_shipping_quote.post>[0]
            options?: Parameters<typeof client.shipment.create_from_shipping_quote.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShipmentCreateFromShippingQuoteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getShipmentShipmentIdQueryKey(params: Parameters<typeof client.shipment>[0]) {
  return ['shipment', '/shipment/{shipmentId}', params] as const
}

export function getShipmentShipmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shipment>[0],
  options?: Parameters<ReturnType<typeof client.shipment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShipmentShipmentIdQueryKey>
  >({
    queryKey: getShipmentShipmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shipment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShipmentShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.shipment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShipmentShipmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShipmentShipmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostShipmentShipmentIdCancelMutationKey() {
  return ['shipment', '/shipment/{shipmentId}/cancel', 'POST'] as const
}

export function getPostShipmentShipmentIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shipment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShipmentShipmentIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipment(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShipmentShipmentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shipment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShipmentShipmentIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getShipmentShipmentIdDownloadLabelFileQueryKey(
  params: Parameters<typeof client.shipment>[0],
) {
  return ['shipment', '/shipment/{shipmentId}/download_label_file', params] as const
}

export function getShipmentShipmentIdDownloadLabelFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipment>[0],
  options?: Parameters<ReturnType<typeof client.shipment>['download_label_file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShipmentShipmentIdDownloadLabelFileQueryKey>
  >({
    queryKey: getShipmentShipmentIdDownloadLabelFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shipment(params)
        .download_label_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShipmentShipmentIdDownloadLabelFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shipment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShipmentShipmentIdDownloadLabelFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipment>['download_label_file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShipmentShipmentIdDownloadLabelFileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostShippingQuoteMutationKey() {
  return ['shipping_quote', '/shipping_quote', 'POST'] as const
}

export function getPostShippingQuoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shipping_quote.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shipping_quote.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shipping_quote.post>[0]
      options: Parameters<typeof client.shipping_quote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShippingQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipping_quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShippingQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.shipping_quote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shipping_quote.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shipping_quote.post>[0]
            options: Parameters<typeof client.shipping_quote.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShippingQuoteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getShippingQuoteShippingQuoteIdQueryKey(
  params: Parameters<typeof client.shipping_quote>[0],
) {
  return ['shipping_quote', '/shipping_quote/{shippingQuoteId}', params] as const
}

export function getShippingQuoteShippingQuoteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipping_quote>[0],
  options?: Parameters<ReturnType<typeof client.shipping_quote>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShippingQuoteShippingQuoteIdQueryKey>
  >({
    queryKey: getShippingQuoteShippingQuoteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shipping_quote(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShippingQuoteShippingQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shipping_quote>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShippingQuoteShippingQuoteIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipping_quote>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShippingQuoteShippingQuoteIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
