import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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
>(params: Parameters<typeof client.api.pub.transactions>[0]) {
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
      const { data, error } = await client.api.pub.transactions(params).payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPubTransactionsTransactionIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pub.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPubTransactionsTransactionIdPaymentsMutationOptions<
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

export function getApiPvtAffiliationsQueryKey() {
  return ['api', '/api/pvt/affiliations'] as const
}

export function getApiPvtAffiliationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>['error'], null>,
>(options: Parameters<typeof client.api.pvt.affiliations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtAffiliationsQueryKey>
  >({
    queryKey: getApiPvtAffiliationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt.affiliations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtAffiliations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtAffiliationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.pvt.affiliations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPvtAffiliationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiPvtAffiliations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPvtAffiliationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPvtAffiliationsAffiliationIdQueryKey(
  params: Parameters<typeof client.api.pvt.affiliations>[0],
) {
  return ['api', '/api/pvt/affiliations/{affiliationId}', params] as const
}

export function getApiPvtAffiliationsAffiliationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.affiliations>[0],
  options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtAffiliationsAffiliationIdQueryKey>
  >({
    queryKey: getApiPvtAffiliationsAffiliationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt
        .affiliations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtAffiliationsAffiliationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pvt.affiliations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtAffiliationsAffiliationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPvtAffiliationsAffiliationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.pvt.affiliations>[0]) {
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
      const { data, error } = await client.api.pvt.affiliations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiPvtAffiliationsAffiliationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.affiliations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPvtAffiliationsAffiliationIdMutationOptions<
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

export function getApiPvtInstallmentsQueryKey(
  options: Parameters<typeof client.api.pvt.installments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pvt/installments', keyArgs] as const
}

export function getApiPvtInstallmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pvt.installments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.installments.get>>['error'], null>,
>(options: Parameters<typeof client.api.pvt.installments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pvt.installments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtInstallmentsQueryKey>
  >({
    queryKey: getApiPvtInstallmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt.installments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtInstallments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.pvt.installments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.installments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pvt.installments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtInstallmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.pvt.installments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPvtInstallmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPvtMerchantsPaymentSystemsQueryKey() {
  return ['api', '/api/pvt/merchants/payment-systems'] as const
}

export function getApiPvtMerchantsPaymentSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.pvt.merchants)['payment-systems']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtMerchantsPaymentSystemsQueryKey>
  >({
    queryKey: getApiPvtMerchantsPaymentSystemsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt.merchants['payment-systems'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtMerchantsPaymentSystems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtMerchantsPaymentSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pvt.merchants)['payment-systems']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPvtMerchantsPaymentSystemsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPvtRulesQueryKey() {
  return ['api', '/api/pvt/rules'] as const
}

export function getApiPvtRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.get>>['error'], null>,
>(options: Parameters<typeof client.api.pvt.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtRulesQueryKey>
  >({
    queryKey: getApiPvtRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt.rules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtRules<
  TData = Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtRulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.pvt.rules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPvtRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiPvtRules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pvt.rules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.pvt.rules.post>[0]
            options: Parameters<typeof client.api.pvt.rules.post>[1]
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
    const mutationDefaults = getPostApiPvtRulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPvtRulesRuleIdQueryKey(params: Parameters<typeof client.api.pvt.rules>[0]) {
  return ['api', '/api/pvt/rules/{ruleId}', params] as const
}

export function getApiPvtRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.rules>[0],
  options: Parameters<ReturnType<typeof client.api.pvt.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtRulesRuleIdQueryKey>
  >({
    queryKey: getApiPvtRulesRuleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt
        .rules(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pvt.rules>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtRulesRuleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.rules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPvtRulesRuleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.pvt.rules>[0]) {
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
      const { data, error } = await client.api.pvt.rules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.rules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPvtRulesRuleIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.pvt.rules>[0]) {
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
      const { data, error } = await client.api.pvt.rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.rules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPvtRulesRuleIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiPvtTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPvtTransactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPvtTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.api.pvt.transactions>[0],
) {
  return ['api', '/api/pvt/transactions/{transactionId}', params] as const
}

export function getApiPvtTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options: Parameters<ReturnType<typeof client.api.pvt.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtTransactionsTransactionIdQueryKey>
  >({
    queryKey: getApiPvtTransactionsTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt
        .transactions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtTransactionsTransactionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPvtTransactionsTransactionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.pvt.transactions>[0]) {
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
        .transactions(params)
        ['additional-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPvtTransactionsTransactionIdAdditionalData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPvtTransactionsTransactionIdAdditionalDataMutationOptions<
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
>(params: Parameters<typeof client.api.pvt.transactions>[0]) {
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
        .transactions(params)
        ['authorization-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPvtTransactionsTransactionIdAuthorizationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiPvtTransactionsTransactionIdAuthorizationRequestMutationOptions<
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
>(params: Parameters<typeof client.api.pvt.transactions>[0]) {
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
        .transactions(params)
        ['cancellation-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPvtTransactionsTransactionIdCancellationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiPvtTransactionsTransactionIdCancellationRequestMutationOptions<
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
>(params: Parameters<typeof client.api.pvt.transactions>[0]) {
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
      const { data, error } = await client.api.pvt.transactions(params).payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPvtTransactionsTransactionIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPvtTransactionsTransactionIdPaymentsMutationOptions<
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

export function getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  params2: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0],
) {
  return [
    'api',
    '/api/pvt/transactions/{transactionId}/payments/{paymentId}',
    params,
    params2,
  ] as const
}

export function getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryOptions<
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
  params: Parameters<typeof client.api.pvt.transactions>[0],
  params2: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey>
  >({
    queryKey: getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt
        .transactions(params)
        .payments(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtTransactionsTransactionIdPaymentsPaymentId<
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
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  params2: () => Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPvtTransactionsTransactionIdPaymentsPaymentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.pvt.transactions>[0]) {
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
        .transactions(params)
        ['refunding-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPvtTransactionsTransactionIdRefundingRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPvtTransactionsTransactionIdRefundingRequestMutationOptions<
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
>(params: Parameters<typeof client.api.pvt.transactions>[0]) {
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
        .transactions(params)
        ['settlement-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPvtTransactionsTransactionIdSettlementRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPvtTransactionsTransactionIdSettlementRequestMutationOptions<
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

export function getApiPvtTransactionsTransactionIdSettlementsQueryKey(
  params: Parameters<typeof client.api.pvt.transactions>[0],
) {
  return ['api', '/api/pvt/transactions/{transactionId}/settlements', params] as const
}

export function getApiPvtTransactionsTransactionIdSettlementsQueryOptions<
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
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options: Parameters<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvtTransactionsTransactionIdSettlementsQueryKey>
  >({
    queryKey: getApiPvtTransactionsTransactionIdSettlementsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvt
        .transactions(params)
        .settlements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPvtTransactionsTransactionIdSettlements<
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
  params: () => Parameters<typeof client.api.pvt.transactions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPvtTransactionsTransactionIdSettlementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPvtTransactionsTransactionIdSettlementsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
