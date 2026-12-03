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

export function usePostShipmentCreateFromShippingQuote<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShipmentCreateFromShippingQuoteMutationOptions<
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

export function getShipmentShipmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>,
) {
  return ['shipment', '/shipment/{shipmentId}', toValue(params)] as const
}

export function getShipmentShipmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>,
  options?: Parameters<ReturnType<typeof client.shipment>['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentShipmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shipment(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentShipmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentShipmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shipment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>) {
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
      const { data, error } = await client.shipment(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShipmentShipmentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShipmentShipmentIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getShipmentShipmentIdDownloadLabelFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>,
) {
  return ['shipment', '/shipment/{shipmentId}/download_label_file', toValue(params)] as const
}

export function getShipmentShipmentIdDownloadLabelFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>,
  options?: Parameters<ReturnType<typeof client.shipment>['download_label_file']['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentShipmentIdDownloadLabelFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shipment(toValue(params))
        .download_label_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentShipmentIdDownloadLabelFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentShipmentIdDownloadLabelFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipment>['download_label_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentShipmentIdDownloadLabelFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shipment(toValue(params))
          .download_label_file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostShippingQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.shipping_quote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shipping_quote.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shipping_quote.post>[0]
            options: Parameters<typeof client.shipping_quote.post>[1]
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
  const mutationDefaults = getPostShippingQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShippingQuoteShippingQuoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipping_quote>[0]>,
) {
  return ['shipping_quote', '/shipping_quote/{shippingQuoteId}', toValue(params)] as const
}

export function getShippingQuoteShippingQuoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipping_quote>[0]>,
  options?: Parameters<ReturnType<typeof client.shipping_quote>['get']>[0],
) {
  return {
    queryKey: computed(() => getShippingQuoteShippingQuoteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shipping_quote(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShippingQuoteShippingQuoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipping_quote>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShippingQuoteShippingQuoteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipping_quote>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShippingQuoteShippingQuoteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shipping_quote(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
