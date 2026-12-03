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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2PaymentsAuthorizationsAuthorizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>,
) {
  return ['v2', '/v2/payments/authorizations/{authorization_id}', toValue(params)] as const
}

export function getV2PaymentsAuthorizationsAuthorizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments.authorizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsAuthorizationsAuthorizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.payments
        .authorizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments.authorizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsAuthorizationsAuthorizationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsAuthorizationsAuthorizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.payments
          .authorizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>) {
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
        .authorizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>) {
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
        .authorizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.payments.authorizations>['reauthorize']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>) {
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
        .authorizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.authorizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.payments.authorizations>['void']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v2.payments.authorizations>['void']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.payments.authorizations>['void']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.captures>[0]>,
) {
  return ['v2', '/v2/payments/captures/{capture_id}', toValue(params)] as const
}

export function getV2PaymentsCapturesCaptureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.captures>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments.captures>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsCapturesCaptureIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.payments
        .captures(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.captures>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsCapturesCaptureIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsCapturesCaptureIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.payments
          .captures(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.captures>[0]>) {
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
      const { data, error } = await client.v2.payments
        .captures(toValue(params))
        .refund.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.captures>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments.captures>['refund']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.payments.captures>['refund']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.payments.captures>['refund']['post']
            >[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.refunds>[0]>,
) {
  return ['v2', '/v2/payments/refunds/{refund_id}', toValue(params)] as const
}

export function getV2PaymentsRefundsRefundIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.refunds>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments.refunds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsRefundsRefundIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.payments
        .refunds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments.refunds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments.refunds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsRefundsRefundIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsRefundsRefundIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.payments
          .refunds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
