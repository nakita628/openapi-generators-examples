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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2PaymentsAuthorizationsAuthorizationIdQueryKey(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
) {
  return ['v2', '/v2/payments/authorizations/{authorization_id}', params] as const
}

export function getV2PaymentsAuthorizationsAuthorizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsAuthorizationsAuthorizationIdQueryKey>
  >({
    queryKey: getV2PaymentsAuthorizationsAuthorizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.payments
        .authorizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentsAuthorizationsAuthorizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsAuthorizationsAuthorizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentsAuthorizationsAuthorizationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsAuthorizationsAuthorizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsAuthorizationsAuthorizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsAuthorizationsAuthorizationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PaymentsAuthorizationsAuthorizationIdCaptureMutationKey() {
  return ['v2', '/v2/payments/authorizations/{authorization_id}/capture', 'POST'] as const
}

export function getPostV2PaymentsAuthorizationsAuthorizationIdCaptureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.payments.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.payments.authorizations>['capture']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsAuthorizationsAuthorizationIdCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments
        .authorizations(params)
        .capture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsAuthorizationsAuthorizationIdCapture<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.payments.authorizations>['capture']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.payments.authorizations>['capture']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.payments.authorizations>['capture']['post']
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
  const mutationDefaults = getPostV2PaymentsAuthorizationsAuthorizationIdCaptureMutationOptions<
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

export function getPostV2PaymentsAuthorizationsAuthorizationIdReauthorizeMutationKey() {
  return ['v2', '/v2/payments/authorizations/{authorization_id}/reauthorize', 'POST'] as const
}

export function getPostV2PaymentsAuthorizationsAuthorizationIdReauthorizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.payments.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsAuthorizationsAuthorizationIdReauthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments
        .authorizations(params)
        .reauthorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsAuthorizationsAuthorizationIdReauthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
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
  const mutationDefaults = getPostV2PaymentsAuthorizationsAuthorizationIdReauthorizeMutationOptions<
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

export function getPostV2PaymentsAuthorizationsAuthorizationIdVoidMutationKey() {
  return ['v2', '/v2/payments/authorizations/{authorization_id}/void', 'POST'] as const
}

export function getPostV2PaymentsAuthorizationsAuthorizationIdVoidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.payments.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsAuthorizationsAuthorizationIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments
        .authorizations(params)
        .void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsAuthorizationsAuthorizationIdVoid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.payments.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.payments.authorizations>['void']['post']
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
  const mutationDefaults = getPostV2PaymentsAuthorizationsAuthorizationIdVoidMutationOptions<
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

export function getV2PaymentsCapturesCaptureIdQueryKey(
  params: Parameters<typeof client.v2.payments.captures>[0],
) {
  return ['v2', '/v2/payments/captures/{capture_id}', params] as const
}

export function getV2PaymentsCapturesCaptureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.captures>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments.captures>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsCapturesCaptureIdQueryKey>
  >({
    queryKey: getV2PaymentsCapturesCaptureIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.payments
        .captures(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentsCapturesCaptureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.captures>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsCapturesCaptureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments.captures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentsCapturesCaptureIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsCapturesCaptureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.captures>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsCapturesCaptureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments.captures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsCapturesCaptureIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PaymentsCapturesCaptureIdRefundMutationKey() {
  return ['v2', '/v2/payments/captures/{capture_id}/refund', 'POST'] as const
}

export function getPostV2PaymentsCapturesCaptureIdRefundMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.payments.captures>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsCapturesCaptureIdRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments.captures(params).refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsCapturesCaptureIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.payments.captures>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PaymentsCapturesCaptureIdRefundMutationOptions<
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

export function getPostV2PaymentsFindEligibleMethodsMutationKey() {
  return ['v2', '/v2/payments/find-eligible-methods', 'POST'] as const
}

export function getPostV2PaymentsFindEligibleMethodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.payments)['find-eligible-methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.payments)['find-eligible-methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[0]
      options?: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsFindEligibleMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments['find-eligible-methods'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsFindEligibleMethods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.payments)['find-eligible-methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.payments)['find-eligible-methods']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[0]
          options?: Parameters<(typeof client.v2.payments)['find-eligible-methods']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PaymentsFindEligibleMethodsMutationOptions<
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

export function getV2PaymentsRefundsRefundIdQueryKey(
  params: Parameters<typeof client.v2.payments.refunds>[0],
) {
  return ['v2', '/v2/payments/refunds/{refund_id}', params] as const
}

export function getV2PaymentsRefundsRefundIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.refunds>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments.refunds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsRefundsRefundIdQueryKey>
  >({
    queryKey: getV2PaymentsRefundsRefundIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.payments
        .refunds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentsRefundsRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.refunds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsRefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments.refunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentsRefundsRefundIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsRefundsRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments.refunds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsRefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments.refunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsRefundsRefundIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
