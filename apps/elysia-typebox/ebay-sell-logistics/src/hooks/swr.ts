import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getShipmentKey() {
  return ['shipment'] as const
}

export function getShippingQuoteKey() {
  return ['shipping_quote'] as const
}

export function getPostShipmentCreateFromShippingQuoteKey() {
  return ['shipment', '/shipment/create_from_shipping_quote', 'POST'] as const
}

export function usePostShipmentCreateFromShippingQuote<
  TError = Exclude<
    Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shipment.create_from_shipping_quote.post>[0]
      options?: Parameters<typeof client.shipment.create_from_shipping_quote.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShipmentCreateFromShippingQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shipment.create_from_shipping_quote.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shipment.create_from_shipping_quote.post>[0]
        options?: Parameters<typeof client.shipment.create_from_shipping_quote.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shipment.create_from_shipping_quote.post>[0]
            options?: Parameters<typeof client.shipment.create_from_shipping_quote.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipment.create_from_shipping_quote.post(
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

export function getGetShipmentShipmentIdKey(params: Parameters<typeof client.shipment>[0]) {
  return ['shipment', '/shipment/{shipmentId}', params] as const
}

export function useGetShipmentShipmentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shipment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentShipmentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shipment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShipmentShipmentIdCancelKey() {
  return ['shipment', '/shipment/{shipmentId}/cancel', 'POST'] as const
}

export function usePostShipmentShipmentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShipmentShipmentIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.shipment>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipment(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentShipmentIdDownloadLabelFileKey(
  params: Parameters<typeof client.shipment>[0],
) {
  return ['shipment', '/shipment/{shipmentId}/download_label_file', params] as const
}

export function useGetShipmentShipmentIdDownloadLabelFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipment>['download_label_file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentShipmentIdDownloadLabelFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipment(params).download_label_file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentShipmentIdDownloadLabelFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipment>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipment>['download_label_file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentShipmentIdDownloadLabelFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipment>['download_label_file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipment(params).download_label_file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShippingQuoteKey() {
  return ['shipping_quote', '/shipping_quote', 'POST'] as const
}

export function usePostShippingQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.shipping_quote.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipping_quote.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shipping_quote.post>[0]
      options: Parameters<typeof client.shipping_quote.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShippingQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shipping_quote.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shipping_quote.post>[0]
        options: Parameters<typeof client.shipping_quote.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shipping_quote.post>[0]
            options: Parameters<typeof client.shipping_quote.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipping_quote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShippingQuoteShippingQuoteIdKey(
  params: Parameters<typeof client.shipping_quote>[0],
) {
  return ['shipping_quote', '/shipping_quote/{shippingQuoteId}', params] as const
}

export function useGetShippingQuoteShippingQuoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipping_quote>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipping_quote>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShippingQuoteShippingQuoteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipping_quote(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShippingQuoteShippingQuoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipping_quote>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipping_quote>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShippingQuoteShippingQuoteIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipping_quote>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipping_quote(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
