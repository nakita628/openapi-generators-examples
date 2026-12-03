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

export function get_3dsecureKey() {
  return ['3dsecure'] as const
}

export function getAmlKey() {
  return ['aml'] as const
}

export function getAttachmentsKey() {
  return ['attachments'] as const
}

export function getAuthenticationOptionsKey() {
  return ['authentication-options'] as const
}

export function getAuthenticationTokensKey() {
  return ['authentication-tokens'] as const
}

export function getBankAccountsKey() {
  return ['bank-accounts'] as const
}

export function getBlocklistsKey() {
  return ['blocklists'] as const
}

export function getCouponsKey() {
  return ['coupons'] as const
}

export function getCouponsRedemptionsKey() {
  return ['coupons-redemptions'] as const
}

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getCustomFieldsKey() {
  return ['custom-fields'] as const
}

export function getCustomerTimelineCustomEventsKey() {
  return ['customer-timeline-custom-events'] as const
}

export function getCustomerTimelineEventsKey() {
  return ['customer-timeline-events'] as const
}

export function getCustomersKey() {
  return ['customers'] as const
}

export function getDigitalWalletsKey() {
  return ['digital-wallets'] as const
}

export function getDisputesKey() {
  return ['disputes'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getInvoicesKey() {
  return ['invoices'] as const
}

export function getKycDocumentsKey() {
  return ['kyc-documents'] as const
}

export function getKycRequestsKey() {
  return ['kyc-requests'] as const
}

export function getPasswordTokensKey() {
  return ['password-tokens'] as const
}

export function getPaymentCardsKey() {
  return ['payment-cards'] as const
}

export function getPaymentInstrumentsKey() {
  return ['payment-instruments'] as const
}

export function getPayoutsKey() {
  return ['payouts'] as const
}

export function getPaypalAccountsKey() {
  return ['paypal-accounts'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getReadyToPayKey() {
  return ['ready-to-pay'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getShippingZonesKey() {
  return ['shipping-zones'] as const
}

export function getSubscriptionCancellationsKey() {
  return ['subscription-cancellations'] as const
}

export function getSubscriptionReactivationsKey() {
  return ['subscription-reactivations'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function get3dsecureQueryKey(options?: Parameters<(typeof client)['3dsecure']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3dsecure', '/3dsecure', keyArgs] as const
}

export function get3dsecureQueryOptions(
  options?: Parameters<(typeof client)['3dsecure']['get']>[0],
) {
  return {
    queryKey: get3dsecureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3dsecure'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use3dsecure<
  TData = Extract<Awaited<ReturnType<(typeof client)['3dsecure']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['3dsecure']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['3dsecure']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['3dsecure']['get']>>, { error: null }>['data'],
          ReturnType<typeof get3dsecureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3dsecure']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3dsecureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3dsecure'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost3dsecureMutationKey() {
  return ['3dsecure', '/3dsecure', 'POST'] as const
}

export function getPost3dsecureMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3dsecure']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['3dsecure']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['3dsecure']['post']>[0]
      options?: Parameters<(typeof client)['3dsecure']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3dsecureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3dsecure'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3dsecure<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3dsecure']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3dsecure']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['3dsecure']['post']>[0]
            options?: Parameters<(typeof client)['3dsecure']['post']>[1]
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
  const mutationDefaults = getPost3dsecureMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get3dsecureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3dsecure']>[0]>,
) {
  return ['3dsecure', '/3dsecure/{id}', toValue(params)] as const
}

export function get3dsecureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3dsecure']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3dsecure']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3dsecureIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3dsecure'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use3dsecureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3dsecure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3dsecure']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3dsecure']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3dsecure']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3dsecure']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3dsecureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3dsecure']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3dsecureIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3dsecure'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmlQueryKey(options: Parameters<typeof client.aml.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aml', '/aml', keyArgs] as const
}

export function getAmlQueryOptions(options: Parameters<typeof client.aml.get>[0]) {
  return {
    queryKey: getAmlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aml.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAml<
  TData = Extract<Awaited<ReturnType<typeof client.aml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aml.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aml.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aml.get>>, { error: null }>['data'],
          ReturnType<typeof getAmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAmlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aml.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAttachmentsQueryKey(options?: Parameters<typeof client.attachments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments', keyArgs] as const
}

export function getAttachmentsQueryOptions(options?: Parameters<typeof client.attachments.get>[0]) {
  return {
    queryKey: getAttachmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.attachments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
          ReturnType<typeof getAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAttachmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.attachments.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAttachmentsMutationKey() {
  return ['attachments', '/attachments', 'POST'] as const
}

export function getPostAttachmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.attachments.post>[0]
      options?: Parameters<typeof client.attachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.attachments.post>[0]
            options?: Parameters<typeof client.attachments.post>[1]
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
  const mutationDefaults = getPostAttachmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAttachmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
) {
  return ['attachments', '/attachments/{id}', toValue(params)] as const
}

export function getAttachmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: Parameters<ReturnType<typeof client.attachments>['get']>[0],
) {
  return {
    queryKey: computed(() => getAttachmentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .attachments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAttachmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAttachmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAttachmentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .attachments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAttachmentsIdMutationKey() {
  return ['attachments', '/attachments/{id}', 'PUT'] as const
}

export function getPutAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.attachments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.attachments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['put']>[1]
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
  const mutationDefaults = getPutAttachmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAttachmentsIdMutationKey() {
  return ['attachments', '/attachments/{id}', 'DELETE'] as const
}

export function getDeleteAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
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
  const mutationDefaults = getDeleteAttachmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthenticationOptionsQueryKey() {
  return ['authentication-options', '/authentication-options'] as const
}

export function getAuthenticationOptionsQueryOptions(
  options?: Parameters<(typeof client)['authentication-options']['get']>[0],
) {
  return {
    queryKey: getAuthenticationOptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['authentication-options'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthenticationOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['authentication-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['authentication-options']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['authentication-options']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['authentication-options']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthenticationOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['authentication-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthenticationOptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['authentication-options'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAuthenticationOptionsMutationKey() {
  return ['authentication-options', '/authentication-options', 'PUT'] as const
}

export function getPutAuthenticationOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['authentication-options']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['authentication-options']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['authentication-options']['put']>[0]
      options?: Parameters<(typeof client)['authentication-options']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthenticationOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authentication-options'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthenticationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['authentication-options']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['authentication-options']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['authentication-options']['put']>[0]
            options?: Parameters<(typeof client)['authentication-options']['put']>[1]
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
  const mutationDefaults = getPutAuthenticationOptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthenticationTokensQueryKey(
  options?: Parameters<(typeof client)['authentication-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication-tokens', '/authentication-tokens', keyArgs] as const
}

export function getAuthenticationTokensQueryOptions(
  options?: Parameters<(typeof client)['authentication-tokens']['get']>[0],
) {
  return {
    queryKey: getAuthenticationTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['authentication-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthenticationTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['authentication-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['authentication-tokens']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['authentication-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['authentication-tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthenticationTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['authentication-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthenticationTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['authentication-tokens'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAuthenticationTokensMutationKey() {
  return ['authentication-tokens', '/authentication-tokens', 'POST'] as const
}

export function getPostAuthenticationTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['authentication-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['authentication-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['authentication-tokens']['post']>[0]
      options?: Parameters<(typeof client)['authentication-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthenticationTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authentication-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthenticationTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['authentication-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['authentication-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['authentication-tokens']['post']>[0]
            options?: Parameters<(typeof client)['authentication-tokens']['post']>[1]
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
  const mutationDefaults = getPostAuthenticationTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthenticationTokensTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['authentication-tokens']>[0]>,
) {
  return ['authentication-tokens', '/authentication-tokens/{token}', toValue(params)] as const
}

export function getAuthenticationTokensTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['authentication-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['authentication-tokens']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthenticationTokensTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['authentication-tokens'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthenticationTokensToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['authentication-tokens']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthenticationTokensTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['authentication-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthenticationTokensTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['authentication-tokens'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAuthenticationTokensTokenMutationKey() {
  return ['authentication-tokens', '/authentication-tokens/{token}', 'DELETE'] as const
}

export function getDeleteAuthenticationTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['authentication-tokens']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['authentication-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['authentication-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthenticationTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authentication-tokens'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthenticationTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['authentication-tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['authentication-tokens']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['authentication-tokens']>['delete']>[1]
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
  const mutationDefaults = getDeleteAuthenticationTokensTokenMutationOptions<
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

export function getPostAuthenticationTokensTokenExchangeMutationKey() {
  return ['authentication-tokens', '/authentication-tokens/{token}/exchange', 'POST'] as const
}

export function getPostAuthenticationTokensTokenExchangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['authentication-tokens']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthenticationTokensTokenExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['authentication-tokens'](toValue(params)).exchange.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthenticationTokensTokenExchange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['authentication-tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['authentication-tokens']>['exchange']['post']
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
  const mutationDefaults = getPostAuthenticationTokensTokenExchangeMutationOptions<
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

export function getBankAccountsQueryKey(
  options?: Parameters<(typeof client)['bank-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bank-accounts', '/bank-accounts', keyArgs] as const
}

export function getBankAccountsQueryOptions(
  options?: Parameters<(typeof client)['bank-accounts']['get']>[0],
) {
  return {
    queryKey: getBankAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bank-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBankAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['bank-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bank-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBankAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bank-accounts'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBankAccountsMutationKey() {
  return ['bank-accounts', '/bank-accounts', 'POST'] as const
}

export function getPostBankAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['bank-accounts']['post']>[0]
      options?: Parameters<(typeof client)['bank-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bank-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBankAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bank-accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['bank-accounts']['post']>[0]
            options?: Parameters<(typeof client)['bank-accounts']['post']>[1]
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
  const mutationDefaults = getPostBankAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBankAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
) {
  return ['bank-accounts', '/bank-accounts/{id}', toValue(params)] as const
}

export function getBankAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBankAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bank-accounts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBankAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBankAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bank-accounts'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBankAccountsIdMutationKey() {
  return ['bank-accounts', '/bank-accounts/{id}', 'PUT'] as const
}

export function getPutBankAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBankAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bank-accounts'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['put']>[1]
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
  const mutationDefaults = getPutBankAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBankAccountsIdMutationKey() {
  return ['bank-accounts', '/bank-accounts/{id}', 'PATCH'] as const
}

export function getPatchBankAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['bank-accounts']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBankAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bank-accounts'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBankAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['bank-accounts']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['patch']>[1]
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
  const mutationDefaults = getPatchBankAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBankAccountsIdDeactivationMutationKey() {
  return ['bank-accounts', '/bank-accounts/{id}/deactivation', 'POST'] as const
}

export function getPostBankAccountsIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBankAccountsIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bank-accounts'](toValue(params)).deactivation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostBankAccountsIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bank-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['bank-accounts']>['deactivation']['post']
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
  const mutationDefaults = getPostBankAccountsIdDeactivationMutationOptions<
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

export function getBlocklistsQueryKey(options?: Parameters<typeof client.blocklists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocklists', '/blocklists', keyArgs] as const
}

export function getBlocklistsQueryOptions(options?: Parameters<typeof client.blocklists.get>[0]) {
  return {
    queryKey: getBlocklistsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blocklists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBlocklists<
  TData = Extract<Awaited<ReturnType<typeof client.blocklists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocklists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.blocklists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.blocklists.get>>, { error: null }>['data'],
          ReturnType<typeof getBlocklistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocklists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBlocklistsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blocklists.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBlocklistsMutationKey() {
  return ['blocklists', '/blocklists', 'POST'] as const
}

export function getPostBlocklistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.blocklists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.blocklists.post>[0]
      options?: Parameters<typeof client.blocklists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBlocklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBlocklists<
  TError = Exclude<Awaited<ReturnType<typeof client.blocklists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.blocklists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.blocklists.post>[0]
            options?: Parameters<typeof client.blocklists.post>[1]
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
  const mutationDefaults = getPostBlocklistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBlocklistsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
) {
  return ['blocklists', '/blocklists/{id}', toValue(params)] as const
}

export function getBlocklistsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: Parameters<ReturnType<typeof client.blocklists>['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocklistsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocklists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBlocklistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocklistsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocklists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBlocklistsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocklists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBlocklistsIdMutationKey() {
  return ['blocklists', '/blocklists/{id}', 'PUT'] as const
}

export function getPutBlocklistsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.blocklists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.blocklists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBlocklistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBlocklistsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.blocklists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.blocklists>['put']>[1]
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
  const mutationDefaults = getPutBlocklistsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBlocklistsIdMutationKey() {
  return ['blocklists', '/blocklists/{id}', 'DELETE'] as const
}

export function getDeleteBlocklistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.blocklists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.blocklists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBlocklistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blocklists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBlocklistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blocklists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocklists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.blocklists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.blocklists>['delete']>[1]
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
  const mutationDefaults = getDeleteBlocklistsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCouponsQueryKey(options?: Parameters<typeof client.coupons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coupons', '/coupons', keyArgs] as const
}

export function getCouponsQueryOptions(options?: Parameters<typeof client.coupons.get>[0]) {
  return {
    queryKey: getCouponsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.coupons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCoupons<
  TData = Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
          ReturnType<typeof getCouponsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.coupons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCouponsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.coupons.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCouponsMutationKey() {
  return ['coupons', '/coupons', 'POST'] as const
}

export function getPostCouponsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.coupons.post>[0]
      options?: Parameters<typeof client.coupons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCouponsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.coupons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.coupons.post>[0]
            options?: Parameters<typeof client.coupons.post>[1]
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
  const mutationDefaults = getPostCouponsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCouponsRedemptionsQueryKey(
  options?: Parameters<(typeof client)['coupons-redemptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coupons-redemptions', '/coupons-redemptions', keyArgs] as const
}

export function getCouponsRedemptionsQueryOptions(
  options?: Parameters<(typeof client)['coupons-redemptions']['get']>[0],
) {
  return {
    queryKey: getCouponsRedemptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['coupons-redemptions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCouponsRedemptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['coupons-redemptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['coupons-redemptions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['coupons-redemptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['coupons-redemptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCouponsRedemptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['coupons-redemptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCouponsRedemptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['coupons-redemptions'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCouponsRedemptionsMutationKey() {
  return ['coupons-redemptions', '/coupons-redemptions', 'POST'] as const
}

export function getPostCouponsRedemptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['coupons-redemptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['coupons-redemptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['coupons-redemptions']['post']>[0]
      options?: Parameters<(typeof client)['coupons-redemptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCouponsRedemptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['coupons-redemptions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCouponsRedemptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['coupons-redemptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['coupons-redemptions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['coupons-redemptions']['post']>[0]
            options?: Parameters<(typeof client)['coupons-redemptions']['post']>[1]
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
  const mutationDefaults = getPostCouponsRedemptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCouponsRedemptionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['coupons-redemptions']>[0]>,
) {
  return ['coupons-redemptions', '/coupons-redemptions/{id}', toValue(params)] as const
}

export function getCouponsRedemptionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['coupons-redemptions']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['coupons-redemptions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCouponsRedemptionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['coupons-redemptions'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCouponsRedemptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['coupons-redemptions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCouponsRedemptionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['coupons-redemptions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCouponsRedemptionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['coupons-redemptions'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCouponsRedemptionsIdCancelMutationKey() {
  return ['coupons-redemptions', '/coupons-redemptions/{id}/cancel', 'POST'] as const
}

export function getPostCouponsRedemptionsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['coupons-redemptions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCouponsRedemptionsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['coupons-redemptions'](toValue(params)).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCouponsRedemptionsIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['coupons-redemptions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['coupons-redemptions']>['cancel']['post']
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
  const mutationDefaults = getPostCouponsRedemptionsIdCancelMutationOptions<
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

export function getCouponsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
) {
  return ['coupons', '/coupons/{id}', toValue(params)] as const
}

export function getCouponsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: Parameters<ReturnType<typeof client.coupons>['get']>[0],
) {
  return {
    queryKey: computed(() => getCouponsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .coupons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCouponsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCouponsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.coupons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCouponsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .coupons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCouponsIdMutationKey() {
  return ['coupons', '/coupons/{id}', 'PUT'] as const
}

export function getPutCouponsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.coupons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.coupons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCouponsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.coupons(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCouponsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.coupons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.coupons>['put']>[1]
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
  const mutationDefaults = getPutCouponsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCouponsIdExpirationMutationKey() {
  return ['coupons', '/coupons/{id}/expiration', 'POST'] as const
}

export function getPostCouponsIdExpirationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.coupons>['expiration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.coupons>['expiration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.coupons>['expiration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.coupons>['expiration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCouponsIdExpirationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.coupons(toValue(params)).expiration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCouponsIdExpiration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.coupons>['expiration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.coupons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.coupons>['expiration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.coupons>['expiration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.coupons>['expiration']['post']>[1]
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
  const mutationDefaults = getPostCouponsIdExpirationMutationOptions<TError, TOnMutateResult>(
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

export function getCredentialsQueryKey(options?: Parameters<typeof client.credentials.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials', keyArgs] as const
}

export function getCredentialsQueryOptions(options?: Parameters<typeof client.credentials.get>[0]) {
  return {
    queryKey: getCredentialsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCredentials<
  TData = Extract<Awaited<ReturnType<typeof client.credentials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.credentials.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.credentials.get>>, { error: null }>['data'],
          ReturnType<typeof getCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCredentialsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.credentials.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCredentialsMutationKey() {
  return ['credentials', '/credentials', 'POST'] as const
}

export function getPostCredentialsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credentials.post>[0]
      options?: Parameters<typeof client.credentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.credentials.post>[0]
            options?: Parameters<typeof client.credentials.post>[1]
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
  const mutationDefaults = getPostCredentialsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCredentialsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.credentials>[0]>,
) {
  return ['credentials', '/credentials/{id}', toValue(params)] as const
}

export function getCredentialsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.credentials>[0]>,
  options?: Parameters<ReturnType<typeof client.credentials>['get']>[0],
) {
  return {
    queryKey: computed(() => getCredentialsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .credentials(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCredentialsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.credentials>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCredentialsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credentials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCredentialsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .credentials(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCredentialsIdMutationKey() {
  return ['credentials', '/credentials/{id}', 'PUT'] as const
}

export function getPutCredentialsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.credentials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credentials>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.credentials>['put']>[0]
      options?: Parameters<ReturnType<typeof client.credentials>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCredentialsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credentials(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.credentials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credentials>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.credentials>['put']>[0]
            options?: Parameters<ReturnType<typeof client.credentials>['put']>[1]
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
  const mutationDefaults = getPutCredentialsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCredentialsIdMutationKey() {
  return ['credentials', '/credentials/{id}', 'DELETE'] as const
}

export function getDeleteCredentialsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.credentials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.credentials>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.credentials>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCredentialsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credentials(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.credentials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.credentials>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.credentials>['delete']>[1]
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
  const mutationDefaults = getDeleteCredentialsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomFieldsResourceQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['custom-fields']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom-fields', '/custom-fields/{resource}', toValue(params), keyArgs] as const
}

export function getCustomFieldsResourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['custom-fields']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomFieldsResourceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['custom-fields'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomFieldsResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-fields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-fields']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['custom-fields']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['custom-fields']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomFieldsResourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['custom-fields']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomFieldsResourceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['custom-fields'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomFieldsResourceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['custom-fields']>>[0]>,
) {
  return [
    'custom-fields',
    '/custom-fields/{resource}/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCustomFieldsResourceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['custom-fields']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['custom-fields']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomFieldsResourceNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['custom-fields'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomFieldsResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['custom-fields']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomFieldsResourceNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['custom-fields']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomFieldsResourceNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['custom-fields'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCustomFieldsResourceNameMutationKey() {
  return ['custom-fields', '/custom-fields/{resource}/{name}', 'PUT'] as const
}

export function getPutCustomFieldsResourceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['custom-fields']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomFieldsResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-fields'](toValue(params))(toValue(params2)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomFieldsResourceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['custom-fields']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['custom-fields']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['custom-fields']>>['put']>[1]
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
  const mutationDefaults = getPutCustomFieldsResourceNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getCustomerTimelineCustomEventsQueryKey(
  options?: Parameters<(typeof client)['customer-timeline-custom-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer-timeline-custom-events', '/customer-timeline-custom-events', keyArgs] as const
}

export function getCustomerTimelineCustomEventsQueryOptions(
  options?: Parameters<(typeof client)['customer-timeline-custom-events']['get']>[0],
) {
  return {
    queryKey: getCustomerTimelineCustomEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['customer-timeline-custom-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomerTimelineCustomEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomerTimelineCustomEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['customer-timeline-custom-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomerTimelineCustomEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['customer-timeline-custom-events'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCustomerTimelineCustomEventsMutationKey() {
  return ['customer-timeline-custom-events', '/customer-timeline-custom-events', 'POST'] as const
}

export function getPostCustomerTimelineCustomEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['customer-timeline-custom-events']['post']>[0]
      options?: Parameters<(typeof client)['customer-timeline-custom-events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomerTimelineCustomEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['customer-timeline-custom-events'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomerTimelineCustomEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['customer-timeline-custom-events']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['customer-timeline-custom-events']['post']>[0]
            options?: Parameters<(typeof client)['customer-timeline-custom-events']['post']>[1]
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
  const mutationDefaults = getPostCustomerTimelineCustomEventsMutationOptions<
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

export function getCustomerTimelineCustomEventsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['customer-timeline-custom-events']>[0]>,
) {
  return [
    'customer-timeline-custom-events',
    '/customer-timeline-custom-events/{id}',
    toValue(params),
  ] as const
}

export function getCustomerTimelineCustomEventsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['customer-timeline-custom-events']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['customer-timeline-custom-events']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomerTimelineCustomEventsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['customer-timeline-custom-events'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomerTimelineCustomEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['customer-timeline-custom-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-timeline-custom-events']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['customer-timeline-custom-events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['customer-timeline-custom-events']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['customer-timeline-custom-events']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomerTimelineCustomEventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['customer-timeline-custom-events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomerTimelineCustomEventsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['customer-timeline-custom-events'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomerTimelineEventsQueryKey(
  options?: Parameters<(typeof client)['customer-timeline-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer-timeline-events', '/customer-timeline-events', keyArgs] as const
}

export function getCustomerTimelineEventsQueryOptions(
  options?: Parameters<(typeof client)['customer-timeline-events']['get']>[0],
) {
  return {
    queryKey: getCustomerTimelineEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['customer-timeline-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomerTimelineEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer-timeline-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-timeline-events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['customer-timeline-events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['customer-timeline-events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomerTimelineEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['customer-timeline-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomerTimelineEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['customer-timeline-events'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomersQueryKey(options?: Parameters<typeof client.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers', keyArgs] as const
}

export function getCustomersQueryOptions(options?: Parameters<typeof client.customers.get>[0]) {
  return {
    queryKey: getCustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCustomersMutationKey() {
  return ['customers', '/customers', 'POST'] as const
}

export function getPostCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.customers.post>[0]
      options?: Parameters<typeof client.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.customers.post>[0]
            options?: Parameters<typeof client.customers.post>[1]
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
  const mutationDefaults = getPostCustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{id}', toValue(params), keyArgs] as const
}

export function getCustomersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCustomersIdMutationKey() {
  return ['customers', '/customers/{id}', 'PUT'] as const
}

export function getPutCustomersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['put']>[1]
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
  const mutationDefaults = getPutCustomersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCustomersIdMutationKey() {
  return ['customers', '/customers/{id}', 'DELETE'] as const
}

export function getDeleteCustomersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.customers>['delete']>[1]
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
  const mutationDefaults = getDeleteCustomersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomersIdLeadSourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
) {
  return ['customers', '/customers/{id}/lead-source', toValue(params)] as const
}

export function getCustomersIdLeadSourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['lead-source']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersIdLeadSourceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        ['lead-source'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersIdLeadSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersIdLeadSourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['lead-source']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomersIdLeadSourceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          ['lead-source'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCustomersIdLeadSourceMutationKey() {
  return ['customers', '/customers/{id}/lead-source', 'PUT'] as const
}

export function getPutCustomersIdLeadSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['lead-source']['put']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['lead-source']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomersIdLeadSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(toValue(params))
        ['lead-source'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomersIdLeadSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.customers>['lead-source']['put']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['lead-source']['put']>[1]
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
  const mutationDefaults = getPutCustomersIdLeadSourceMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCustomersIdLeadSourceMutationKey() {
  return ['customers', '/customers/{id}/lead-source', 'DELETE'] as const
}

export function getDeleteCustomersIdLeadSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.customers>['lead-source']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['lead-source']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersIdLeadSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(toValue(params))
        ['lead-source'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersIdLeadSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['lead-source']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.customers>['lead-source']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['lead-source']['delete']>[1]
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
  const mutationDefaults = getDeleteCustomersIdLeadSourceMutationOptions<TError, TOnMutateResult>(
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

export function getCustomersIdTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{id}/timeline', toValue(params), keyArgs] as const
}

export function getCustomersIdTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['timeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersIdTimelineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersIdTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersIdTimelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomersIdTimelineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCustomersIdTimelineMutationKey() {
  return ['customers', '/customers/{id}/timeline', 'POST'] as const
}

export function getPostCustomersIdTimelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.customers>['timeline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.customers>['timeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomersIdTimelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customers(toValue(params)).timeline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomersIdTimeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['timeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.customers>['timeline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['timeline']['post']>[1]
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
  const mutationDefaults = getPostCustomersIdTimelineMutationOptions<TError, TOnMutateResult>(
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

export function getCustomersIdTimelineMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['timeline']>[0]>,
) {
  return [
    'customers',
    '/customers/{id}/timeline/{messageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCustomersIdTimelineMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['timeline']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['timeline']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersIdTimelineMessageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        .timeline(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersIdTimelineMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['timeline']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersIdTimelineMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['timeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomersIdTimelineMessageIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          .timeline(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCustomersIdTimelineMessageIdMutationKey() {
  return ['customers', '/customers/{id}/timeline/{messageId}', 'DELETE'] as const
}

export function getDeleteCustomersIdTimelineMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['timeline']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersIdTimelineMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(toValue(params))
        .timeline(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersIdTimelineMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customers>['timeline']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['timeline']>['delete']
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
  const mutationDefaults = getDeleteCustomersIdTimelineMessageIdMutationOptions<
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

export function getCustomersIdUpcomingInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['upcoming-invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{id}/upcoming-invoices', toValue(params), keyArgs] as const
}

export function getCustomersIdUpcomingInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.customers>['upcoming-invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomersIdUpcomingInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customers(toValue(params))
        ['upcoming-invoices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomersIdUpcomingInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['upcoming-invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['upcoming-invoices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['upcoming-invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customers>['upcoming-invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomersIdUpcomingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['upcoming-invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomersIdUpcomingInvoicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customers(toValue(params))
          ['upcoming-invoices'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDigitalWalletsValidationMutationKey() {
  return ['digital-wallets', '/digital-wallets/validation', 'POST'] as const
}

export function getPostDigitalWalletsValidationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['digital-wallets']['validation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['digital-wallets']['validation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['digital-wallets']['validation']['post']>[0]
      options?: Parameters<(typeof client)['digital-wallets']['validation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDigitalWalletsValidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['digital-wallets'].validation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDigitalWalletsValidation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['digital-wallets']['validation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['digital-wallets']['validation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['digital-wallets']['validation']['post']>[0]
            options?: Parameters<(typeof client)['digital-wallets']['validation']['post']>[1]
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
  const mutationDefaults = getPostDigitalWalletsValidationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDisputesQueryKey(options?: Parameters<typeof client.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['disputes', '/disputes', keyArgs] as const
}

export function getDisputesQueryOptions(options?: Parameters<typeof client.disputes.get>[0]) {
  return {
    queryKey: getDisputesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDisputes<
  TData = Extract<Awaited<ReturnType<typeof client.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.disputes.get>>, { error: null }>['data'],
          ReturnType<typeof getDisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDisputesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.disputes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDisputesMutationKey() {
  return ['disputes', '/disputes', 'POST'] as const
}

export function getPostDisputesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.disputes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.disputes.post>[0]
      options?: Parameters<typeof client.disputes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisputesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disputes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.disputes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.disputes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.disputes.post>[0]
            options?: Parameters<typeof client.disputes.post>[1]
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
  const mutationDefaults = getPostDisputesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDisputesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.disputes>[0]>,
) {
  return ['disputes', '/disputes/{id}', toValue(params)] as const
}

export function getDisputesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.disputes>['get']>[0],
) {
  return {
    queryKey: computed(() => getDisputesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .disputes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDisputesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disputes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDisputesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDisputesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .disputes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDisputesIdMutationKey() {
  return ['disputes', '/disputes/{id}', 'PUT'] as const
}

export function getPutDisputesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disputes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.disputes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disputes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.disputes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.disputes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDisputesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disputes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDisputesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disputes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disputes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.disputes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.disputes>['put']>[1]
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
  const mutationDefaults = getPutDisputesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesQueryKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function getFilesQueryOptions(options?: Parameters<typeof client.files.get>[0]) {
  return {
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
          ReturnType<typeof getFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.files.post>[0]
            options?: Parameters<typeof client.files.post>[1]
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
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return ['files', '/files/{id}', toValue(params)] as const
}

export function getFilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFilesIdMutationKey() {
  return ['files', '/files/{id}', 'PUT'] as const
}

export function getPutFilesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['put']>[0]
      options?: Parameters<ReturnType<typeof client.files>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFilesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['put']>[0]
            options?: Parameters<ReturnType<typeof client.files>['put']>[1]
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
  const mutationDefaults = getPutFilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFilesIdMutationKey() {
  return ['files', '/files/{id}', 'DELETE'] as const
}

export function getDeleteFilesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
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
  const mutationDefaults = getDeleteFilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
) {
  return ['files', '/files/{id}/download', toValue(params)] as const
}

export function getFilesIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInvoicesQueryKey(options?: Parameters<typeof client.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices', keyArgs] as const
}

export function getInvoicesQueryOptions(options?: Parameters<typeof client.invoices.get>[0]) {
  return {
    queryKey: getInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
          ReturnType<typeof getInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.invoices.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInvoicesMutationKey() {
  return ['invoices', '/invoices', 'POST'] as const
}

export function getPostInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invoices.post>[0]
      options?: Parameters<typeof client.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invoices.post>[0]
            options?: Parameters<typeof client.invoices.post>[1]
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
  const mutationDefaults = getPostInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvoicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices/{id}', toValue(params), keyArgs] as const
}

export function getInvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInvoicesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutInvoicesIdMutationKey() {
  return ['invoices', '/invoices/{id}', 'PUT'] as const
}

export function getPutInvoicesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvoicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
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
  const mutationDefaults = getPutInvoicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvoicesIdAbandonMutationKey() {
  return ['invoices', '/invoices/{id}/abandon', 'POST'] as const
}

export function getPostInvoicesIdAbandonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['abandon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['abandon']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['abandon']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['abandon']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdAbandonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).abandon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdAbandon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['abandon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['abandon']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.invoices>['abandon']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['abandon']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdAbandonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvoicesIdIssueMutationKey() {
  return ['invoices', '/invoices/{id}/issue', 'POST'] as const
}

export function getPostInvoicesIdIssueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['issue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['issue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['issue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['issue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdIssueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).issue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdIssue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['issue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['issue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['issue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['issue']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdIssueMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvoicesIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices/{id}/items', toValue(params), keyArgs] as const
}

export function getInvoicesIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .invoices(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInvoicesIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInvoicesIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .invoices(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInvoicesIdItemsMutationKey() {
  return ['invoices', '/invoices/{id}/items', 'POST'] as const
}

export function getPostInvoicesIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['items']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdItemsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvoicesIdRecalculateMutationKey() {
  return ['invoices', '/invoices/{id}/recalculate', 'POST'] as const
}

export function getPostInvoicesIdRecalculateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['recalculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['recalculate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['recalculate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['recalculate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdRecalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).recalculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdRecalculate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['recalculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['recalculate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.invoices>['recalculate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['recalculate']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdRecalculateMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvoicesIdReissueMutationKey() {
  return ['invoices', '/invoices/{id}/reissue', 'POST'] as const
}

export function getPostInvoicesIdReissueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['reissue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['reissue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['reissue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdReissueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).reissue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdReissue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['reissue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['reissue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['reissue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['reissue']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdReissueMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvoicesIdTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices/{id}/timeline', toValue(params), keyArgs] as const
}

export function getInvoicesIdTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['timeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesIdTimelineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .invoices(toValue(params))
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInvoicesIdTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesIdTimelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInvoicesIdTimelineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .invoices(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInvoicesIdTimelineMutationKey() {
  return ['invoices', '/invoices/{id}/timeline', 'POST'] as const
}

export function getPostInvoicesIdTimelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['timeline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['timeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdTimelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).timeline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdTimeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['timeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['timeline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['timeline']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdTimelineMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvoicesIdTimelineMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.invoices>['timeline']>[0]>,
) {
  return [
    'invoices',
    '/invoices/{id}/timeline/{messageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInvoicesIdTimelineMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.invoices>['timeline']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.invoices>['timeline']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesIdTimelineMessageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .invoices(toValue(params))
        .timeline(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInvoicesIdTimelineMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.invoices>['timeline']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesIdTimelineMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.invoices>['timeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInvoicesIdTimelineMessageIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .invoices(toValue(params))
          .timeline(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInvoicesIdTimelineMessageIdMutationKey() {
  return ['invoices', '/invoices/{id}/timeline/{messageId}', 'DELETE'] as const
}

export function getDeleteInvoicesIdTimelineMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.invoices>['timeline']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvoicesIdTimelineMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .invoices(toValue(params))
        .timeline(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvoicesIdTimelineMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.invoices>['timeline']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.invoices>['timeline']>['delete']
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
  const mutationDefaults = getDeleteInvoicesIdTimelineMessageIdMutationOptions<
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

export function getPostInvoicesIdTransactionMutationKey() {
  return ['invoices', '/invoices/{id}/transaction', 'POST'] as const
}

export function getPostInvoicesIdTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['transaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['transaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['transaction']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['transaction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdTransaction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['transaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['transaction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['transaction']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['transaction']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdTransactionMutationOptions<TError, TOnMutateResult>(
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

export function getInvoicesIdTransactionAllocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['transaction-allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices/{id}/transaction-allocations', toValue(params), keyArgs] as const
}

export function getInvoicesIdTransactionAllocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.invoices>['transaction-allocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getInvoicesIdTransactionAllocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .invoices(toValue(params))
        ['transaction-allocations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInvoicesIdTransactionAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['transaction-allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.invoices>['transaction-allocations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.invoices>['transaction-allocations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.invoices>['transaction-allocations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInvoicesIdTransactionAllocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['transaction-allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInvoicesIdTransactionAllocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .invoices(toValue(params))
          ['transaction-allocations'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInvoicesIdVoidMutationKey() {
  return ['invoices', '/invoices/{id}/void', 'POST'] as const
}

export function getPostInvoicesIdVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(toValue(params)).void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvoicesIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[1]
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
  const mutationDefaults = getPostInvoicesIdVoidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKycDocumentsQueryKey(
  options?: Parameters<(typeof client)['kyc-documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kyc-documents', '/kyc-documents', keyArgs] as const
}

export function getKycDocumentsQueryOptions(
  options?: Parameters<(typeof client)['kyc-documents']['get']>[0],
) {
  return {
    queryKey: getKycDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['kyc-documents'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKycDocuments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['kyc-documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['kyc-documents']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['kyc-documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['kyc-documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKycDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['kyc-documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKycDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['kyc-documents'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostKycDocumentsMutationKey() {
  return ['kyc-documents', '/kyc-documents', 'POST'] as const
}

export function getPostKycDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kyc-documents']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['kyc-documents']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['kyc-documents']['post']>[0]
      options?: Parameters<(typeof client)['kyc-documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKycDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-documents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKycDocuments<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kyc-documents']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['kyc-documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['kyc-documents']['post']>[0]
            options?: Parameters<(typeof client)['kyc-documents']['post']>[1]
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
  const mutationDefaults = getPostKycDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKycDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
) {
  return ['kyc-documents', '/kyc-documents/{id}', toValue(params)] as const
}

export function getKycDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getKycDocumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['kyc-documents'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKycDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKycDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKycDocumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['kyc-documents'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutKycDocumentsIdMutationKey() {
  return ['kyc-documents', '/kyc-documents/{id}', 'PUT'] as const
}

export function getPutKycDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kyc-documents']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKycDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-documents'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKycDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kyc-documents']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['put']>[1]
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
  const mutationDefaults = getPutKycDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKycDocumentsIdAcceptanceMutationKey() {
  return ['kyc-documents', '/kyc-documents/{id}/acceptance', 'POST'] as const
}

export function getPostKycDocumentsIdAcceptanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKycDocumentsIdAcceptanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-documents'](toValue(params)).acceptance.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostKycDocumentsIdAcceptance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kyc-documents']>['acceptance']['post']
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
  const mutationDefaults = getPostKycDocumentsIdAcceptanceMutationOptions<TError, TOnMutateResult>(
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

export function getPostKycDocumentsIdMatchesMutationKey() {
  return ['kyc-documents', '/kyc-documents/{id}/matches', 'POST'] as const
}

export function getPostKycDocumentsIdMatchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKycDocumentsIdMatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-documents'](toValue(params)).matches.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostKycDocumentsIdMatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['matches']['post']>[1]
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
  const mutationDefaults = getPostKycDocumentsIdMatchesMutationOptions<TError, TOnMutateResult>(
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

export function getPostKycDocumentsIdRejectionMutationKey() {
  return ['kyc-documents', '/kyc-documents/{id}/rejection', 'POST'] as const
}

export function getPostKycDocumentsIdRejectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['rejection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['rejection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kyc-documents']>['rejection']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['rejection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKycDocumentsIdRejectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-documents'](toValue(params)).rejection.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostKycDocumentsIdRejection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['rejection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['rejection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kyc-documents']>['rejection']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['kyc-documents']>['rejection']['post']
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
  const mutationDefaults = getPostKycDocumentsIdRejectionMutationOptions<TError, TOnMutateResult>(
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

export function getPostKycDocumentsIdReviewMutationKey() {
  return ['kyc-documents', '/kyc-documents/{id}/review', 'POST'] as const
}

export function getPostKycDocumentsIdReviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['review']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['review']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kyc-documents']>['review']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['review']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKycDocumentsIdReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-documents'](toValue(params)).review.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostKycDocumentsIdReview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['review']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-documents']>['review']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['kyc-documents']>['review']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['kyc-documents']>['review']['post']>[1]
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
  const mutationDefaults = getPostKycDocumentsIdReviewMutationOptions<TError, TOnMutateResult>(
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

export function getKycRequestsQueryKey(
  options?: Parameters<(typeof client)['kyc-requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kyc-requests', '/kyc-requests', keyArgs] as const
}

export function getKycRequestsQueryOptions(
  options?: Parameters<(typeof client)['kyc-requests']['get']>[0],
) {
  return {
    queryKey: getKycRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['kyc-requests'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKycRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['kyc-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['kyc-requests']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['kyc-requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['kyc-requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKycRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['kyc-requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKycRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['kyc-requests'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostKycRequestsMutationKey() {
  return ['kyc-requests', '/kyc-requests', 'POST'] as const
}

export function getPostKycRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kyc-requests']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['kyc-requests']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['kyc-requests']['post']>[0]
      options?: Parameters<(typeof client)['kyc-requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKycRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-requests'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKycRequests<
  TError = Exclude<Awaited<ReturnType<(typeof client)['kyc-requests']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['kyc-requests']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['kyc-requests']['post']>[0]
            options?: Parameters<(typeof client)['kyc-requests']['post']>[1]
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
  const mutationDefaults = getPostKycRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKycRequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-requests']>[0]>,
) {
  return ['kyc-requests', '/kyc-requests/{id}', toValue(params)] as const
}

export function getKycRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-requests']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['kyc-requests']>['get']>[0],
) {
  return {
    queryKey: computed(() => getKycRequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['kyc-requests'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKycRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-requests']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKycRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['kyc-requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKycRequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['kyc-requests'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteKycRequestsIdMutationKey() {
  return ['kyc-requests', '/kyc-requests/{id}', 'DELETE'] as const
}

export function getDeleteKycRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-requests']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['kyc-requests']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['kyc-requests']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKycRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-requests'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKycRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-requests']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['kyc-requests']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['kyc-requests']>['delete']>[1]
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
  const mutationDefaults = getDeleteKycRequestsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchKycRequestsIdMutationKey() {
  return ['kyc-requests', '/kyc-requests/{id}', 'PATCH'] as const
}

export function getPatchKycRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-requests']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['kyc-requests']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['kyc-requests']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchKycRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['kyc-requests'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchKycRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['kyc-requests']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['kyc-requests']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['kyc-requests']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['kyc-requests']>['patch']>[1]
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
  const mutationDefaults = getPatchKycRequestsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPasswordTokensQueryKey(
  options?: Parameters<(typeof client)['password-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['password-tokens', '/password-tokens', keyArgs] as const
}

export function getPasswordTokensQueryOptions(
  options?: Parameters<(typeof client)['password-tokens']['get']>[0],
) {
  return {
    queryKey: getPasswordTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['password-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePasswordTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['password-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['password-tokens']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['password-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['password-tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPasswordTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['password-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPasswordTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['password-tokens'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPasswordTokensMutationKey() {
  return ['password-tokens', '/password-tokens', 'POST'] as const
}

export function getPostPasswordTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['password-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['password-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['password-tokens']['post']>[0]
      options?: Parameters<(typeof client)['password-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['password-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPasswordTokens<
  TError = Exclude<Awaited<ReturnType<(typeof client)['password-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['password-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['password-tokens']['post']>[0]
            options?: Parameters<(typeof client)['password-tokens']['post']>[1]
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
  const mutationDefaults = getPostPasswordTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPasswordTokensIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['password-tokens']>[0]>,
) {
  return ['password-tokens', '/password-tokens/{id}', toValue(params)] as const
}

export function getPasswordTokensIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['password-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['password-tokens']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPasswordTokensIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['password-tokens'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePasswordTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['password-tokens']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPasswordTokensIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['password-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPasswordTokensIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['password-tokens'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePasswordTokensIdMutationKey() {
  return ['password-tokens', '/password-tokens/{id}', 'DELETE'] as const
}

export function getDeletePasswordTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['password-tokens']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['password-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['password-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePasswordTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['password-tokens'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePasswordTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['password-tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['password-tokens']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['password-tokens']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['password-tokens']>['delete']>[1]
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
  const mutationDefaults = getDeletePasswordTokensIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentCardsQueryKey(
  options?: Parameters<(typeof client)['payment-cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment-cards', '/payment-cards', keyArgs] as const
}

export function getPaymentCardsQueryOptions(
  options?: Parameters<(typeof client)['payment-cards']['get']>[0],
) {
  return {
    queryKey: getPaymentCardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payment-cards'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['payment-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['payment-cards']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payment-cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['payment-cards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['payment-cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentCardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payment-cards'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPaymentCardsMutationKey() {
  return ['payment-cards', '/payment-cards', 'POST'] as const
}

export function getPostPaymentCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['payment-cards']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['payment-cards']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['payment-cards']['post']>[0]
      options?: Parameters<(typeof client)['payment-cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-cards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentCards<
  TError = Exclude<Awaited<ReturnType<(typeof client)['payment-cards']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payment-cards']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['payment-cards']['post']>[0]
            options?: Parameters<(typeof client)['payment-cards']['post']>[1]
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
  const mutationDefaults = getPostPaymentCardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentCardsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>,
) {
  return ['payment-cards', '/payment-cards/{id}', toValue(params)] as const
}

export function getPaymentCardsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['payment-cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentCardsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payment-cards'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentCardsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['payment-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentCardsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payment-cards'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPaymentCardsIdMutationKey() {
  return ['payment-cards', '/payment-cards/{id}', 'PUT'] as const
}

export function getPutPaymentCardsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['payment-cards']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-cards']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentCardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-cards'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPaymentCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['payment-cards']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['payment-cards']>['put']>[1]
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
  const mutationDefaults = getPutPaymentCardsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPaymentCardsIdMutationKey() {
  return ['payment-cards', '/payment-cards/{id}', 'PATCH'] as const
}

export function getPatchPaymentCardsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['payment-cards']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-cards']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentCardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-cards'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['payment-cards']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['payment-cards']>['patch']>[1]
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
  const mutationDefaults = getPatchPaymentCardsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentCardsIdDeactivationMutationKey() {
  return ['payment-cards', '/payment-cards/{id}/deactivation', 'POST'] as const
}

export function getPostPaymentCardsIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['payment-cards']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-cards']>['deactivation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['payment-cards']>['deactivation']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-cards']>['deactivation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentCardsIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-cards'](toValue(params)).deactivation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentCardsIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['payment-cards']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-cards']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['payment-cards']>['deactivation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['payment-cards']>['deactivation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['payment-cards']>['deactivation']['post']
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
  const mutationDefaults = getPostPaymentCardsIdDeactivationMutationOptions<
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

export function getPaymentInstrumentsQueryKey(
  options?: Parameters<(typeof client)['payment-instruments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment-instruments', '/payment-instruments', keyArgs] as const
}

export function getPaymentInstrumentsQueryOptions(
  options?: Parameters<(typeof client)['payment-instruments']['get']>[0],
) {
  return {
    queryKey: getPaymentInstrumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payment-instruments'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstruments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['payment-instruments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['payment-instruments']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payment-instruments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['payment-instruments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['payment-instruments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentInstrumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payment-instruments'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPaymentInstrumentsMutationKey() {
  return ['payment-instruments', '/payment-instruments', 'POST'] as const
}

export function getPostPaymentInstrumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['payment-instruments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['payment-instruments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['payment-instruments']['post']>[0]
      options?: Parameters<(typeof client)['payment-instruments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInstrumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-instruments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentInstruments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['payment-instruments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['payment-instruments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['payment-instruments']['post']>[0]
            options?: Parameters<(typeof client)['payment-instruments']['post']>[1]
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
  const mutationDefaults = getPostPaymentInstrumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentInstrumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-instruments']>[0]>,
) {
  return ['payment-instruments', '/payment-instruments/{id}', toValue(params)] as const
}

export function getPaymentInstrumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-instruments']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['payment-instruments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentInstrumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['payment-instruments'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentInstrumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-instruments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentInstrumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['payment-instruments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentInstrumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['payment-instruments'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPaymentInstrumentsIdMutationKey() {
  return ['payment-instruments', '/payment-instruments/{id}', 'PATCH'] as const
}

export function getPatchPaymentInstrumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-instruments']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['payment-instruments']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-instruments']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentInstrumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-instruments'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-instruments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['payment-instruments']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['payment-instruments']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['payment-instruments']>['patch']>[1]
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
  const mutationDefaults = getPatchPaymentInstrumentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostPaymentInstrumentsIdDeactivationMutationKey() {
  return ['payment-instruments', '/payment-instruments/{id}/deactivation', 'POST'] as const
}

export function getPostPaymentInstrumentsIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['payment-instruments']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentInstrumentsIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-instruments'](
        toValue(params),
      ).deactivation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentInstrumentsIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['payment-instruments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['payment-instruments']>['deactivation']['post']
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
  const mutationDefaults = getPostPaymentInstrumentsIdDeactivationMutationOptions<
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

export function getPostPayoutsMutationKey() {
  return ['payouts', '/payouts', 'POST'] as const
}

export function getPostPayoutsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payouts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payouts.post>[0]
      options?: Parameters<typeof client.payouts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payouts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payouts.post>[0]
            options?: Parameters<typeof client.payouts.post>[1]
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
  const mutationDefaults = getPostPayoutsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaypalAccountsQueryKey(
  options?: Parameters<(typeof client)['paypal-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['paypal-accounts', '/paypal-accounts', keyArgs] as const
}

export function getPaypalAccountsQueryOptions(
  options?: Parameters<(typeof client)['paypal-accounts']['get']>[0],
) {
  return {
    queryKey: getPaypalAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['paypal-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaypalAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['paypal-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['paypal-accounts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['paypal-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['paypal-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaypalAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['paypal-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaypalAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['paypal-accounts'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPaypalAccountsMutationKey() {
  return ['paypal-accounts', '/paypal-accounts', 'POST'] as const
}

export function getPostPaypalAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['paypal-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['paypal-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['paypal-accounts']['post']>[0]
      options?: Parameters<(typeof client)['paypal-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaypalAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['paypal-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaypalAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['paypal-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['paypal-accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['paypal-accounts']['post']>[0]
            options?: Parameters<(typeof client)['paypal-accounts']['post']>[1]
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
  const mutationDefaults = getPostPaypalAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaypalAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['paypal-accounts']>[0]>,
) {
  return ['paypal-accounts', '/paypal-accounts/{id}', toValue(params)] as const
}

export function getPaypalAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['paypal-accounts']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['paypal-accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaypalAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['paypal-accounts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaypalAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['paypal-accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaypalAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['paypal-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaypalAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['paypal-accounts'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPaypalAccountsIdMutationKey() {
  return ['paypal-accounts', '/paypal-accounts/{id}', 'PUT'] as const
}

export function getPutPaypalAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['paypal-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['paypal-accounts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['paypal-accounts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaypalAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['paypal-accounts'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPaypalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['paypal-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['paypal-accounts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['paypal-accounts']>['put']>[1]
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
  const mutationDefaults = getPutPaypalAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaypalAccountsIdDeactivationMutationKey() {
  return ['paypal-accounts', '/paypal-accounts/{id}/deactivation', 'POST'] as const
}

export function getPostPaypalAccountsIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['paypal-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaypalAccountsIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['paypal-accounts'](toValue(params)).deactivation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPaypalAccountsIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['paypal-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['paypal-accounts']>['deactivation']['post']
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
  const mutationDefaults = getPostPaypalAccountsIdDeactivationMutationOptions<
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

export function getPlansQueryKey(options?: Parameters<typeof client.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans', keyArgs] as const
}

export function getPlansQueryOptions(options?: Parameters<typeof client.plans.get>[0]) {
  return {
    queryKey: getPlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
          ReturnType<typeof getPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plans.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPlansMutationKey() {
  return ['plans', '/plans', 'POST'] as const
}

export function getPostPlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.plans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.plans.post>[0]
      options?: Parameters<typeof client.plans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.plans.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.plans.post>[0]
            options?: Parameters<typeof client.plans.post>[1]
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
  const mutationDefaults = getPostPlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlansIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
  return ['plans', '/plans/{id}', toValue(params)] as const
}

export function getPlansIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.plans>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlansIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlansIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlansIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPlansIdMutationKey() {
  return ['plans', '/plans/{id}', 'PUT'] as const
}

export function getPutPlansIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.plans>['put']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPlansIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPlansId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.plans>['put']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['put']>[1]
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
  const mutationDefaults = getPutPlansIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePlansIdMutationKey() {
  return ['plans', '/plans/{id}', 'DELETE'] as const
}

export function getDeletePlansIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.plans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.plans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlansIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plans(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlansId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.plans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['delete']>[1]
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
  const mutationDefaults = getDeletePlansIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions(options?: Parameters<typeof client.products.get>[0]) {
  return {
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProductsMutationKey() {
  return ['products', '/products', 'POST'] as const
}

export function getPostProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.products.post>[0]
      options?: Parameters<typeof client.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.post>[0]
            options?: Parameters<typeof client.products.post>[1]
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
  const mutationDefaults = getPostProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
) {
  return ['products', '/products/{id}', toValue(params)] as const
}

export function getProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProductsIdMutationKey() {
  return ['products', '/products/{id}', 'PUT'] as const
}

export function getPutProductsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.products>['put']>[0]
      options?: Parameters<ReturnType<typeof client.products>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProductsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.products>['put']>[0]
            options?: Parameters<ReturnType<typeof client.products>['put']>[1]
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
  const mutationDefaults = getPutProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProductsIdMutationKey() {
  return ['products', '/products/{id}', 'DELETE'] as const
}

export function getDeleteProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.products>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.products>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.products>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.products>['delete']>[1]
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
  const mutationDefaults = getDeleteProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReadyToPayMutationKey() {
  return ['ready-to-pay', '/ready-to-pay', 'POST'] as const
}

export function getPostReadyToPayMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ready-to-pay']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['ready-to-pay']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['ready-to-pay']['post']>[0]
      options?: Parameters<(typeof client)['ready-to-pay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReadyToPayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ready-to-pay'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReadyToPay<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ready-to-pay']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ready-to-pay']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['ready-to-pay']['post']>[0]
            options?: Parameters<(typeof client)['ready-to-pay']['post']>[1]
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
  const mutationDefaults = getPostReadyToPayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchQueryKey(options?: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options?: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShippingZonesQueryKey(
  options?: Parameters<(typeof client)['shipping-zones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shipping-zones', '/shipping-zones', keyArgs] as const
}

export function getShippingZonesQueryOptions(
  options?: Parameters<(typeof client)['shipping-zones']['get']>[0],
) {
  return {
    queryKey: getShippingZonesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shipping-zones'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShippingZones<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shipping-zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['shipping-zones']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shipping-zones']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['shipping-zones']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShippingZonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shipping-zones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShippingZonesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shipping-zones'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostShippingZonesMutationKey() {
  return ['shipping-zones', '/shipping-zones', 'POST'] as const
}

export function getPostShippingZonesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shipping-zones']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['shipping-zones']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['shipping-zones']['post']>[0]
      options?: Parameters<(typeof client)['shipping-zones']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShippingZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shipping-zones'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShippingZones<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shipping-zones']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shipping-zones']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shipping-zones']['post']>[0]
            options?: Parameters<(typeof client)['shipping-zones']['post']>[1]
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
  const mutationDefaults = getPostShippingZonesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShippingZonesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipping-zones']>[0]>,
) {
  return ['shipping-zones', '/shipping-zones/{id}', toValue(params)] as const
}

export function getShippingZonesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipping-zones']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['shipping-zones']>['get']>[0],
) {
  return {
    queryKey: computed(() => getShippingZonesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shipping-zones'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShippingZonesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipping-zones']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShippingZonesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['shipping-zones']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShippingZonesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shipping-zones'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutShippingZonesIdMutationKey() {
  return ['shipping-zones', '/shipping-zones/{id}', 'PUT'] as const
}

export function getPutShippingZonesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['shipping-zones']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['shipping-zones']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['shipping-zones']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShippingZonesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shipping-zones'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShippingZonesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipping-zones']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['shipping-zones']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['shipping-zones']>['put']>[1]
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
  const mutationDefaults = getPutShippingZonesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteShippingZonesIdMutationKey() {
  return ['shipping-zones', '/shipping-zones/{id}', 'DELETE'] as const
}

export function getDeleteShippingZonesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['shipping-zones']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['shipping-zones']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['shipping-zones']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShippingZonesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shipping-zones'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShippingZonesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipping-zones']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shipping-zones']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['shipping-zones']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['shipping-zones']>['delete']>[1]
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
  const mutationDefaults = getDeleteShippingZonesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionCancellationsQueryKey(
  options?: Parameters<(typeof client)['subscription-cancellations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription-cancellations', '/subscription-cancellations', keyArgs] as const
}

export function getSubscriptionCancellationsQueryOptions(
  options?: Parameters<(typeof client)['subscription-cancellations']['get']>[0],
) {
  return {
    queryKey: getSubscriptionCancellationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscription-cancellations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionCancellations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscription-cancellations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscription-cancellations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscription-cancellations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['subscription-cancellations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionCancellationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['subscription-cancellations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionCancellationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscription-cancellations'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSubscriptionCancellationsMutationKey() {
  return ['subscription-cancellations', '/subscription-cancellations', 'POST'] as const
}

export function getPostSubscriptionCancellationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscription-cancellations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscription-cancellations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['subscription-cancellations']['post']>[0]
      options?: Parameters<(typeof client)['subscription-cancellations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionCancellationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscription-cancellations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionCancellations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscription-cancellations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscription-cancellations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['subscription-cancellations']['post']>[0]
            options?: Parameters<(typeof client)['subscription-cancellations']['post']>[1]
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
  const mutationDefaults = getPostSubscriptionCancellationsMutationOptions<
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

export function getSubscriptionCancellationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-cancellations']>[0]>,
) {
  return [
    'subscription-cancellations',
    '/subscription-cancellations/{id}',
    toValue(params),
  ] as const
}

export function getSubscriptionCancellationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-cancellations']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['subscription-cancellations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionCancellationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscription-cancellations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionCancellationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-cancellations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionCancellationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['subscription-cancellations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionCancellationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscription-cancellations'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSubscriptionCancellationsIdMutationKey() {
  return ['subscription-cancellations', '/subscription-cancellations/{id}', 'PUT'] as const
}

export function getPutSubscriptionCancellationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-cancellations']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['subscription-cancellations']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['subscription-cancellations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionCancellationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscription-cancellations'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionCancellationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-cancellations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['subscription-cancellations']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['subscription-cancellations']>['put']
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
  const mutationDefaults = getPutSubscriptionCancellationsIdMutationOptions<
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

export function getDeleteSubscriptionCancellationsIdMutationKey() {
  return ['subscription-cancellations', '/subscription-cancellations/{id}', 'DELETE'] as const
}

export function getDeleteSubscriptionCancellationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-cancellations']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['subscription-cancellations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['subscription-cancellations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionCancellationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscription-cancellations'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionCancellationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-cancellations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['subscription-cancellations']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['subscription-cancellations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['subscription-cancellations']>['delete']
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
  const mutationDefaults = getDeleteSubscriptionCancellationsIdMutationOptions<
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

export function getSubscriptionReactivationsQueryKey(
  options?: Parameters<(typeof client)['subscription-reactivations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription-reactivations', '/subscription-reactivations', keyArgs] as const
}

export function getSubscriptionReactivationsQueryOptions(
  options?: Parameters<(typeof client)['subscription-reactivations']['get']>[0],
) {
  return {
    queryKey: getSubscriptionReactivationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscription-reactivations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionReactivations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscription-reactivations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscription-reactivations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscription-reactivations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['subscription-reactivations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionReactivationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['subscription-reactivations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionReactivationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscription-reactivations'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSubscriptionReactivationsMutationKey() {
  return ['subscription-reactivations', '/subscription-reactivations', 'POST'] as const
}

export function getPostSubscriptionReactivationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscription-reactivations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscription-reactivations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['subscription-reactivations']['post']>[0]
      options?: Parameters<(typeof client)['subscription-reactivations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionReactivationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscription-reactivations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionReactivations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscription-reactivations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscription-reactivations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['subscription-reactivations']['post']>[0]
            options?: Parameters<(typeof client)['subscription-reactivations']['post']>[1]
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
  const mutationDefaults = getPostSubscriptionReactivationsMutationOptions<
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

export function getSubscriptionReactivationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-reactivations']>[0]>,
) {
  return [
    'subscription-reactivations',
    '/subscription-reactivations/{id}',
    toValue(params),
  ] as const
}

export function getSubscriptionReactivationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-reactivations']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['subscription-reactivations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionReactivationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['subscription-reactivations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionReactivationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['subscription-reactivations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['subscription-reactivations']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['subscription-reactivations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscription-reactivations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['subscription-reactivations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionReactivationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['subscription-reactivations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionReactivationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['subscription-reactivations'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsQueryKey(options?: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions(
  options?: Parameters<typeof client.subscriptions.get>[0],
) {
  return {
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSubscriptionsMutationKey() {
  return ['subscriptions', '/subscriptions', 'POST'] as const
}

export function getPostSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscriptions.post>[0]
      options?: Parameters<typeof client.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscriptions.post>[0]
            options?: Parameters<typeof client.subscriptions.post>[1]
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
  const mutationDefaults = getPostSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{id}', toValue(params), keyArgs] as const
}

export function getSubscriptionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSubscriptionsIdMutationKey() {
  return ['subscriptions', '/subscriptions/{id}', 'PUT'] as const
}

export function getPutSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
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
  const mutationDefaults = getPutSubscriptionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSubscriptionsIdChangeItemsMutationKey() {
  return ['subscriptions', '/subscriptions/{id}/change-items', 'POST'] as const
}

export function getPostSubscriptionsIdChangeItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['change-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['change-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['change-items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['change-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsIdChangeItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        ['change-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsIdChangeItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['change-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['change-items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['change-items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['change-items']['post']>[1]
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
  const mutationDefaults = getPostSubscriptionsIdChangeItemsMutationOptions<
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

export function getPostSubscriptionsIdInterimInvoiceMutationKey() {
  return ['subscriptions', '/subscriptions/{id}/interim-invoice', 'POST'] as const
}

export function getPostSubscriptionsIdInterimInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['interim-invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['interim-invoice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['interim-invoice']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['interim-invoice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsIdInterimInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        ['interim-invoice'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsIdInterimInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['interim-invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['interim-invoice']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['interim-invoice']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.subscriptions>['interim-invoice']['post']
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
  const mutationDefaults = getPostSubscriptionsIdInterimInvoiceMutationOptions<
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

export function getSubscriptionsIdTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{id}/timeline', toValue(params), keyArgs] as const
}

export function getSubscriptionsIdTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['timeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsIdTimelineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsIdTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsIdTimelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsIdTimelineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSubscriptionsIdTimelineMutationKey() {
  return ['subscriptions', '/subscriptions/{id}/timeline', 'POST'] as const
}

export function getPostSubscriptionsIdTimelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['timeline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['timeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsIdTimelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .timeline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsIdTimeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['timeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subscriptions>['timeline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['timeline']['post']>[1]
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
  const mutationDefaults = getPostSubscriptionsIdTimelineMutationOptions<TError, TOnMutateResult>(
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

export function getSubscriptionsIdTimelineMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['timeline']>[0]>,
) {
  return [
    'subscriptions',
    '/subscriptions/{id}/timeline/{messageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSubscriptionsIdTimelineMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['timeline']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsIdTimelineMessageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .timeline(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsIdTimelineMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['timeline']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsIdTimelineMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsIdTimelineMessageIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .timeline(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSubscriptionsIdTimelineMessageIdMutationKey() {
  return ['subscriptions', '/subscriptions/{id}/timeline/{messageId}', 'DELETE'] as const
}

export function getDeleteSubscriptionsIdTimelineMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['timeline']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsIdTimelineMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .timeline(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsIdTimelineMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.subscriptions>['timeline']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['timeline']>['delete']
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
  const mutationDefaults = getDeleteSubscriptionsIdTimelineMessageIdMutationOptions<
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

export function getSubscriptionsIdUpcomingInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['upcoming-invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{id}/upcoming-invoices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSubscriptionsIdUpcomingInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['upcoming-invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsIdUpcomingInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        ['upcoming-invoices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsIdUpcomingInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsIdUpcomingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['upcoming-invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsIdUpcomingInvoicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          ['upcoming-invoices'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSubscriptionsIdUpcomingInvoicesInvoiceIdIssueMutationKey() {
  return [
    'subscriptions',
    '/subscriptions/{id}/upcoming-invoices/{invoiceId}/issue',
    'POST',
  ] as const
}

export function getPostSubscriptionsIdUpcomingInvoicesInvoiceIdIssueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']>['issue']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.subscriptions>['upcoming-invoices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']>['issue']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']>['issue']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']>['issue']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsIdUpcomingInvoicesInvoiceIdIssueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        ['upcoming-invoices'](toValue(params2))
        .issue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptionsIdUpcomingInvoicesInvoiceIdIssue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.subscriptions>['upcoming-invoices']>['issue']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.subscriptions>['upcoming-invoices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.subscriptions>['upcoming-invoices']
                >['issue']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.subscriptions>['upcoming-invoices']
              >['issue']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.subscriptions>['upcoming-invoices']
              >['issue']['post']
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
  const mutationDefaults = getPostSubscriptionsIdUpcomingInvoicesInvoiceIdIssueMutationOptions<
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

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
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
  const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsTagQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return ['tags', '/tags/{tag}', toValue(params)] as const
}

export function getTagsTagQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTagsTagMutationKey() {
  return ['tags', '/tags/{tag}', 'DELETE'] as const
}

export function getDeleteTagsTagMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTag<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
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
  const mutationDefaults = getDeleteTagsTagMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTagsTagMutationKey() {
  return ['tags', '/tags/{tag}', 'PATCH'] as const
}

export function getPatchTagsTagMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTagsTag<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['patch']>[1]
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
  const mutationDefaults = getPatchTagsTagMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagsTagCustomersMutationKey() {
  return ['tags', '/tags/{tag}/customers', 'POST'] as const
}

export function getPostTagsTagCustomersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['customers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['customers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsTagCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsTagCustomers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['customers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['customers']['post']>[1]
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
  const mutationDefaults = getPostTagsTagCustomersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTagsTagCustomersMutationKey() {
  return ['tags', '/tags/{tag}/customers', 'DELETE'] as const
}

export function getDeleteTagsTagCustomersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['customers']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['customers']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).customers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagCustomers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['customers']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['customers']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['customers']['delete']>[1]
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
  const mutationDefaults = getDeleteTagsTagCustomersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagsTagCustomersCustomerIdMutationKey() {
  return ['tags', '/tags/{tag}/customers/{customerId}', 'POST'] as const
}

export function getPostTagsTagCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['customers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsTagCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tags(toValue(params))
        .customers(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsTagCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['customers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tags>['customers']>['post']>[1]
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
  const mutationDefaults = getPostTagsTagCustomersCustomerIdMutationOptions<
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

export function getDeleteTagsTagCustomersCustomerIdMutationKey() {
  return ['tags', '/tags/{tag}/customers/{customerId}', 'DELETE'] as const
}

export function getDeleteTagsTagCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['customers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tags>['customers']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tags>['customers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tags(toValue(params))
        .customers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tags>['customers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tags>['customers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.tags>['customers']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tags>['customers']>['delete']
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
  const mutationDefaults = getDeleteTagsTagCustomersCustomerIdMutationOptions<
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

export function getTokensQueryKey(options?: Parameters<typeof client.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens', keyArgs] as const
}

export function getTokensQueryOptions(options?: Parameters<typeof client.tokens.get>[0]) {
  return {
    queryKey: getTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTokens<
  TData = Extract<Awaited<ReturnType<typeof client.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tokens.get>>, { error: null }>['data'],
          ReturnType<typeof getTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tokens.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTokensMutationKey() {
  return ['tokens', '/tokens', 'POST'] as const
}

export function getPostTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tokens.post>[0]
      options?: Parameters<typeof client.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tokens.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tokens.post>[0]
            options?: Parameters<typeof client.tokens.post>[1]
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
  const mutationDefaults = getPostTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTokensTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
) {
  return ['tokens', '/tokens/{token}', toValue(params)] as const
}

export function getTokensTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTokensToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTokensTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTransactionsQueryKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions(
  options?: Parameters<typeof client.transactions.get>[0],
) {
  return {
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          ReturnType<typeof getTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTransactionsMutationKey() {
  return ['transactions', '/transactions', 'POST'] as const
}

export function getPostTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.post>[0]
      options?: Parameters<typeof client.transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.post>[0]
            options?: Parameters<typeof client.transactions.post>[1]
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
  const mutationDefaults = getPostTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransactionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions/{id}', toValue(params), keyArgs] as const
}

export function getTransactionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransactionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransactionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchTransactionsIdMutationKey() {
  return ['transactions', '/transactions/{id}', 'PATCH'] as const
}

export function getPatchTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['patch']>[1]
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
  const mutationDefaults = getPatchTransactionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransactionsIdQueryMutationKey() {
  return ['transactions', '/transactions/{id}/query', 'POST'] as const
}

export function getPostTransactionsIdQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions>['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsIdQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(toValue(params)).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsIdQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.transactions>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['query']['post']>[1]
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
  const mutationDefaults = getPostTransactionsIdQueryMutationOptions<TError, TOnMutateResult>(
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

export function getPostTransactionsIdRefundMutationKey() {
  return ['transactions', '/transactions/{id}/refund', 'POST'] as const
}

export function getPostTransactionsIdRefundMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['refund']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['refund']['post']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['refund']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsIdRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(toValue(params)).refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['refund']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['refund']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions>['refund']['post']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['refund']['post']>[1]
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
  const mutationDefaults = getPostTransactionsIdRefundMutationOptions<TError, TOnMutateResult>(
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

export function getTransactionsIdTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.transactions>['timeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions/{id}/timeline', toValue(params), keyArgs] as const
}

export function getTransactionsIdTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.transactions>['timeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getTransactionsIdTimelineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transactions(toValue(params))
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionsIdTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionsIdTimelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transactions>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransactionsIdTimelineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transactions(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTransactionsIdTimelineMutationKey() {
  return ['transactions', '/transactions/{id}/timeline', 'POST'] as const
}

export function getPostTransactionsIdTimelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['timeline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['timeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsIdTimelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .transactions(toValue(params))
        .timeline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsIdTimeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['timeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions>['timeline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['timeline']['post']>[1]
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
  const mutationDefaults = getPostTransactionsIdTimelineMutationOptions<TError, TOnMutateResult>(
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

export function getTransactionsIdTimelineMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transactions>['timeline']>[0]>,
) {
  return [
    'transactions',
    '/transactions/{id}/timeline/{messageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTransactionsIdTimelineMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transactions>['timeline']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.transactions>['timeline']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransactionsIdTimelineMessageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transactions(toValue(params))
        .timeline(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionsIdTimelineMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transactions>['timeline']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionsIdTimelineMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.transactions>['timeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransactionsIdTimelineMessageIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transactions(toValue(params))
          .timeline(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTransactionsIdTimelineMessageIdMutationKey() {
  return ['transactions', '/transactions/{id}/timeline/{messageId}', 'DELETE'] as const
}

export function getDeleteTransactionsIdTimelineMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transactions>['timeline']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransactionsIdTimelineMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .transactions(toValue(params))
        .timeline(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransactionsIdTimelineMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.transactions>['timeline']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.transactions>['timeline']>['delete']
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
  const mutationDefaults = getDeleteTransactionsIdTimelineMessageIdMutationOptions<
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

export function getPostTransactionsIdUpdateMutationKey() {
  return ['transactions', '/transactions/{id}/update', 'POST'] as const
}

export function getPostTransactionsIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(toValue(params)).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsIdUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transactions>['update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transactions>['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.transactions>['update']['post']>[1]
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
  const mutationDefaults = getPostTransactionsIdUpdateMutationOptions<TError, TOnMutateResult>(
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
