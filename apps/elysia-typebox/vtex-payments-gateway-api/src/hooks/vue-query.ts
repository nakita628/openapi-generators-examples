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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiPubTransactionsTransactionIdPaymentsMutationKey() {
  return ['api', '/api/pub/transactions/{transactionId}/payments', 'POST'] as const
}

export function getPostApiPubTransactionsTransactionIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pub.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPubTransactionsTransactionIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pub
        .transactions(toValue(params))
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPubTransactionsTransactionIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pub.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.pub.transactions>['payments']['post']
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
  const mutationDefaults = getPostApiPubTransactionsTransactionIdPaymentsMutationOptions<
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

export function getApiPvtAffiliationsQueryKey() {
  return ['api', '/api/pvt/affiliations'] as const
}

export function getApiPvtAffiliationsQueryOptions(
  options: Parameters<typeof client.api.pvt.affiliations.get>[0],
) {
  return {
    queryKey: getApiPvtAffiliationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt.affiliations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtAffiliations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtAffiliationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.pvt.affiliations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPvtAffiliationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt.affiliations.get({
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

export function getPostApiPvtAffiliationsMutationKey() {
  return ['api', '/api/pvt/affiliations', 'POST'] as const
}

export function getPostApiPvtAffiliationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pvt.affiliations.post>[0]
      options: Parameters<typeof client.api.pvt.affiliations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtAffiliationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt.affiliations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtAffiliations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pvt.affiliations.post>[0]
            options: Parameters<typeof client.api.pvt.affiliations.post>[1]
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
  const mutationDefaults = getPostApiPvtAffiliationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPvtAffiliationsAffiliationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.affiliations>[0]>,
) {
  return ['api', '/api/pvt/affiliations/{affiliationId}', toValue(params)] as const
}

export function getApiPvtAffiliationsAffiliationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.affiliations>[0]>,
  options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPvtAffiliationsAffiliationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt
        .affiliations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtAffiliationsAffiliationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.affiliations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtAffiliationsAffiliationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPvtAffiliationsAffiliationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt
          .affiliations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPvtAffiliationsAffiliationIdMutationKey() {
  return ['api', '/api/pvt/affiliations/{affiliationId}', 'PUT'] as const
}

export function getPutApiPvtAffiliationsAffiliationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.affiliations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPvtAffiliationsAffiliationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt.affiliations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPvtAffiliationsAffiliationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.affiliations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[1]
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
  const mutationDefaults = getPutApiPvtAffiliationsAffiliationIdMutationOptions<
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

export function getApiPvtInstallmentsQueryKey(
  options: Parameters<typeof client.api.pvt.installments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pvt/installments', keyArgs] as const
}

export function getApiPvtInstallmentsQueryOptions(
  options: Parameters<typeof client.api.pvt.installments.get>[0],
) {
  return {
    queryKey: getApiPvtInstallmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt.installments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtInstallments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pvt.installments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.installments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.installments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.installments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtInstallmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.pvt.installments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPvtInstallmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt.installments.get({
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

export function getApiPvtMerchantsPaymentSystemsQueryKey() {
  return ['api', '/api/pvt/merchants/payment-systems'] as const
}

export function getApiPvtMerchantsPaymentSystemsQueryOptions(
  options: Parameters<(typeof client.api.pvt.merchants)['payment-systems']['get']>[0],
) {
  return {
    queryKey: getApiPvtMerchantsPaymentSystemsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt.merchants['payment-systems'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtMerchantsPaymentSystems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtMerchantsPaymentSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pvt.merchants)['payment-systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPvtMerchantsPaymentSystemsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt.merchants['payment-systems'].get({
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

export function getApiPvtRulesQueryKey() {
  return ['api', '/api/pvt/rules'] as const
}

export function getApiPvtRulesQueryOptions(
  options: Parameters<typeof client.api.pvt.rules.get>[0],
) {
  return {
    queryKey: getApiPvtRulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt.rules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtRules<
  TData = Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPvtRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.pvt.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPvtRulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt.rules.get({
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

export function getPostApiPvtRulesMutationKey() {
  return ['api', '/api/pvt/rules', 'POST'] as const
}

export function getPostApiPvtRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pvt.rules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pvt.rules.post>[0]
      options: Parameters<typeof client.api.pvt.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtRules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pvt.rules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.pvt.rules.post>[0]
            options: Parameters<typeof client.api.pvt.rules.post>[1]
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
  const mutationDefaults = getPostApiPvtRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPvtRulesRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.rules>[0]>,
) {
  return ['api', '/api/pvt/rules/{ruleId}', toValue(params)] as const
}

export function getApiPvtRulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.rules>[0]>,
  options: Parameters<ReturnType<typeof client.api.pvt.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPvtRulesRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.rules>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtRulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPvtRulesRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPvtRulesRuleIdMutationKey() {
  return ['api', '/api/pvt/rules/{ruleId}', 'PUT'] as const
}

export function getPutApiPvtRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPvtRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt.rules(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[1]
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
  const mutationDefaults = getPutApiPvtRulesRuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPvtRulesRuleIdMutationKey() {
  return ['api', '/api/pvt/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteApiPvtRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPvtRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt.rules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPvtRulesRuleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiPvtTransactionsMutationKey() {
  return ['api', '/api/pvt/transactions', 'POST'] as const
}

export function getPostApiPvtTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pvt.transactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pvt.transactions.post>[0]
      options: Parameters<typeof client.api.pvt.transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt.transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.transactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pvt.transactions.post>[0]
            options: Parameters<typeof client.api.pvt.transactions.post>[1]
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
  const mutationDefaults = getPostApiPvtTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPvtTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
) {
  return ['api', '/api/pvt/transactions/{transactionId}', toValue(params)] as const
}

export function getApiPvtTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options: Parameters<ReturnType<typeof client.api.pvt.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPvtTransactionsTransactionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtTransactionsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPvtTransactionsTransactionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPvtTransactionsTransactionIdAdditionalDataMutationKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/additional-data', 'POST'] as const
}

export function getPostApiPvtTransactionsTransactionIdAdditionalDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtTransactionsTransactionIdAdditionalDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        ['additional-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtTransactionsTransactionIdAdditionalData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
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
  const mutationDefaults = getPostApiPvtTransactionsTransactionIdAdditionalDataMutationOptions<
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

export function getPostApiPvtTransactionsTransactionIdAuthorizationRequestMutationKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/authorization-request', 'POST'] as const
}

export function getPostApiPvtTransactionsTransactionIdAuthorizationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtTransactionsTransactionIdAuthorizationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        ['authorization-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtTransactionsTransactionIdAuthorizationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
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
  const mutationDefaults =
    getPostApiPvtTransactionsTransactionIdAuthorizationRequestMutationOptions<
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

export function getPostApiPvtTransactionsTransactionIdCancellationRequestMutationKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/cancellation-request', 'POST'] as const
}

export function getPostApiPvtTransactionsTransactionIdCancellationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtTransactionsTransactionIdCancellationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        ['cancellation-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtTransactionsTransactionIdCancellationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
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
  const mutationDefaults = getPostApiPvtTransactionsTransactionIdCancellationRequestMutationOptions<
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

export function getPostApiPvtTransactionsTransactionIdPaymentsMutationKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/payments', 'POST'] as const
}

export function getPostApiPvtTransactionsTransactionIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtTransactionsTransactionIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtTransactionsTransactionIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['payments']['post']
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
  const mutationDefaults = getPostApiPvtTransactionsTransactionIdPaymentsMutationOptions<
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

export function getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0]
  >,
) {
  return [
    'api',
    '/api/pvt/transactions/{transactionId}/payments/{paymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        .payments(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtTransactionsTransactionIdPaymentsPaymentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt
          .transactions(toValue(params))
          .payments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPvtTransactionsTransactionIdRefundingRequestMutationKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/refunding-request', 'POST'] as const
}

export function getPostApiPvtTransactionsTransactionIdRefundingRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtTransactionsTransactionIdRefundingRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        ['refunding-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtTransactionsTransactionIdRefundingRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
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
  const mutationDefaults = getPostApiPvtTransactionsTransactionIdRefundingRequestMutationOptions<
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

export function getPostApiPvtTransactionsTransactionIdSettlementRequestMutationKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/settlement-request', 'POST'] as const
}

export function getPostApiPvtTransactionsTransactionIdSettlementRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPvtTransactionsTransactionIdSettlementRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        ['settlement-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPvtTransactionsTransactionIdSettlementRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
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
  const mutationDefaults = getPostApiPvtTransactionsTransactionIdSettlementRequestMutationOptions<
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

export function getApiPvtTransactionsTransactionIdSettlementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
) {
  return ['api', '/api/pvt/transactions/{transactionId}/settlements', toValue(params)] as const
}

export function getApiPvtTransactionsTransactionIdSettlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options: Parameters<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPvtTransactionsTransactionIdSettlementsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pvt
        .transactions(toValue(params))
        .settlements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPvtTransactionsTransactionIdSettlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pvt.transactions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPvtTransactionsTransactionIdSettlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPvtTransactionsTransactionIdSettlementsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pvt
          .transactions(toValue(params))
          .settlements.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
