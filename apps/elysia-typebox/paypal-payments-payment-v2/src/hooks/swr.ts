import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2PaymentsAuthorizationsAuthorizationIdKey(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
) {
  return ['v2', '/v2/payments/authorizations/{authorization_id}', params] as const
}

export function useGetV2PaymentsAuthorizationsAuthorizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsAuthorizationsAuthorizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.authorizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentsAuthorizationsAuthorizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsAuthorizationsAuthorizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.authorizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentsAuthorizationsAuthorizationIdCaptureKey() {
  return ['v2', '/v2/payments/authorizations/{authorization_id}/capture', 'POST'] as const
}

export function usePostV2PaymentsAuthorizationsAuthorizationIdCapture<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['capture']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsAuthorizationsAuthorizationIdCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['capture']['post']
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
              ReturnType<typeof client.v2.payments.authorizations>['capture']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.payments.authorizations>['capture']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments
          .authorizations(params)
          .capture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentsAuthorizationsAuthorizationIdReauthorizeKey() {
  return ['v2', '/v2/payments/authorizations/{authorization_id}/reauthorize', 'POST'] as const
}

export function usePostV2PaymentsAuthorizationsAuthorizationIdReauthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsAuthorizationsAuthorizationIdReauthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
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
              ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments
          .authorizations(params)
          .reauthorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentsAuthorizationsAuthorizationIdVoidKey() {
  return ['v2', '/v2/payments/authorizations/{authorization_id}/void', 'POST'] as const
}

export function usePostV2PaymentsAuthorizationsAuthorizationIdVoid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['void']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsAuthorizationsAuthorizationIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.payments.authorizations>['void']['post']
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
              ReturnType<typeof client.v2.payments.authorizations>['void']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.payments.authorizations>['void']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments
          .authorizations(params)
          .void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PaymentsCapturesCaptureIdKey(
  params: Parameters<typeof client.v2.payments.captures>[0],
) {
  return ['v2', '/v2/payments/captures/{capture_id}', params] as const
}

export function useGetV2PaymentsCapturesCaptureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.captures>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments.captures>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsCapturesCaptureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.captures(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentsCapturesCaptureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.captures>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments.captures>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsCapturesCaptureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.captures(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PaymentsCapturesCaptureIdRefundKey() {
  return ['v2', '/v2/payments/captures/{capture_id}/refund', 'POST'] as const
}

export function usePostV2PaymentsCapturesCaptureIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.captures>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsCapturesCaptureIdRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.payments.captures>['refund']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments
          .captures(params)
          .refund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PaymentsFindEligibleMethodsKey() {
  return ['v2', '/v2/payments/find-eligible-methods', 'POST'] as const
}

export function usePostV2PaymentsFindEligibleMethods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.payments)['find-eligible-methods']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.payments)['find-eligible-methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[0]
      options?: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PaymentsFindEligibleMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.payments)['find-eligible-methods']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[0]
        options?: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[0]
            options?: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.payments['find-eligible-methods'].post(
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

export function getGetV2PaymentsRefundsRefundIdKey(
  params: Parameters<typeof client.v2.payments.refunds>[0],
) {
  return ['v2', '/v2/payments/refunds/{refund_id}', params] as const
}

export function useGetV2PaymentsRefundsRefundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.refunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments.refunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsRefundsRefundIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.refunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PaymentsRefundsRefundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.refunds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.payments.refunds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PaymentsRefundsRefundIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.payments.refunds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
