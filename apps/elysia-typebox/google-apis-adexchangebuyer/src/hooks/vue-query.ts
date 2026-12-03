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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getBillinginfoKey() {
  return ['billinginfo'] as const
}

export function getCreativesKey() {
  return ['creatives'] as const
}

export function getPerformancereportKey() {
  return ['performancereport'] as const
}

export function getPretargetingconfigsKey() {
  return ['pretargetingconfigs'] as const
}

export function getPrivateauctionKey() {
  return ['privateauction'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getProposalsKey() {
  return ['proposals'] as const
}

export function getPublisherKey() {
  return ['publisher'] as const
}

export function getAccountsQueryKey() {
  return ['accounts', '/accounts'] as const
}

export function getAccountsQueryOptions(options?: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.get({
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

export function getAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{id}', toValue(params)] as const
}

export function getAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAccountsIdMutationKey() {
  return ['accounts', '/accounts/{id}', 'PUT'] as const
}

export function getPutAccountsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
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
  const mutationDefaults = getPutAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountsIdMutationKey() {
  return ['accounts', '/accounts/{id}', 'PATCH'] as const
}

export function getPatchAccountsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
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
  const mutationDefaults = getPatchAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillinginfoQueryKey() {
  return ['billinginfo', '/billinginfo'] as const
}

export function getBillinginfoQueryOptions(options?: Parameters<typeof client.billinginfo.get>[0]) {
  return {
    queryKey: getBillinginfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.billinginfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBillinginfo<
  TData = Extract<Awaited<ReturnType<typeof client.billinginfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billinginfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.billinginfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.billinginfo.get>>, { error: null }>['data'],
          ReturnType<typeof getBillinginfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billinginfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillinginfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.billinginfo.get({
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

export function getBillinginfoAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
) {
  return ['billinginfo', '/billinginfo/{accountId}', toValue(params)] as const
}

export function getBillinginfoAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  options?: Parameters<ReturnType<typeof client.billinginfo>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillinginfoAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .billinginfo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBillinginfoAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillinginfoAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billinginfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBillinginfoAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .billinginfo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillinginfoAccountIdBillingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.billinginfo>>[0]>,
) {
  return [
    'billinginfo',
    '/billinginfo/{accountId}/{billingId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBillinginfoAccountIdBillingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.billinginfo>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillinginfoAccountIdBillingIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .billinginfo(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBillinginfoAccountIdBillingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.billinginfo>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillinginfoAccountIdBillingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBillinginfoAccountIdBillingIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .billinginfo(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBillinginfoAccountIdBillingIdMutationKey() {
  return ['billinginfo', '/billinginfo/{accountId}/{billingId}', 'PUT'] as const
}

export function getPutBillinginfoAccountIdBillingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.billinginfo>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillinginfoAccountIdBillingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .billinginfo(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBillinginfoAccountIdBillingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.billinginfo>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[1]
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
  const mutationDefaults = getPutBillinginfoAccountIdBillingIdMutationOptions<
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

export function getPatchBillinginfoAccountIdBillingIdMutationKey() {
  return ['billinginfo', '/billinginfo/{accountId}/{billingId}', 'PATCH'] as const
}

export function getPatchBillinginfoAccountIdBillingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.billinginfo>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBillinginfoAccountIdBillingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .billinginfo(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBillinginfoAccountIdBillingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billinginfo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.billinginfo>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[1]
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
  const mutationDefaults = getPatchBillinginfoAccountIdBillingIdMutationOptions<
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

export function getCreativesQueryKey(options?: Parameters<typeof client.creatives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['creatives', '/creatives', keyArgs] as const
}

export function getCreativesQueryOptions(options?: Parameters<typeof client.creatives.get>[0]) {
  return {
    queryKey: getCreativesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.creatives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCreatives<
  TData = Extract<Awaited<ReturnType<typeof client.creatives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.creatives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.creatives.get>>, { error: null }>['data'],
          ReturnType<typeof getCreativesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.creatives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCreativesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.creatives.get({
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

export function getPostCreativesMutationKey() {
  return ['creatives', '/creatives', 'POST'] as const
}

export function getPostCreativesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.creatives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.creatives.post>[0]
      options?: Parameters<typeof client.creatives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.creatives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreatives<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.creatives.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.creatives.post>[0]
            options?: Parameters<typeof client.creatives.post>[1]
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
  const mutationDefaults = getPostCreativesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCreativesAccountIdBuyerCreativeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
) {
  return [
    'creatives',
    '/creatives/{accountId}/{buyerCreativeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCreativesAccountIdBuyerCreativeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCreativesAccountIdBuyerCreativeIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .creatives(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCreativesAccountIdBuyerCreativeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCreativesAccountIdBuyerCreativeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCreativesAccountIdBuyerCreativeIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .creatives(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCreativesAccountIdBuyerCreativeIdAddDealDealIdMutationKey() {
  return ['creatives', '/creatives/{accountId}/{buyerCreativeId}/addDeal/{dealId}', 'POST'] as const
}

export function getPostCreativesAccountIdBuyerCreativeIdAddDealDealIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreativesAccountIdBuyerCreativeIdAddDealDealIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .creatives(toValue(params))(toValue(params2))
        .addDeal(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreativesAccountIdBuyerCreativeIdAddDealDealId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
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
  const mutationDefaults = getPostCreativesAccountIdBuyerCreativeIdAddDealDealIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCreativesAccountIdBuyerCreativeIdListDealsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
) {
  return [
    'creatives',
    '/creatives/{accountId}/{buyerCreativeId}/listDeals',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCreativesAccountIdBuyerCreativeIdListDealsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCreativesAccountIdBuyerCreativeIdListDealsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .creatives(toValue(params))(toValue(params2))
        .listDeals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCreativesAccountIdBuyerCreativeIdListDeals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCreativesAccountIdBuyerCreativeIdListDealsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCreativesAccountIdBuyerCreativeIdListDealsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .creatives(toValue(params))(toValue(params2))
          .listDeals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCreativesAccountIdBuyerCreativeIdRemoveDealDealIdMutationKey() {
  return [
    'creatives',
    '/creatives/{accountId}/{buyerCreativeId}/removeDeal/{dealId}',
    'POST',
  ] as const
}

export function getPostCreativesAccountIdBuyerCreativeIdRemoveDealDealIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreativesAccountIdBuyerCreativeIdRemoveDealDealIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .creatives(toValue(params))(toValue(params2))
        .removeDeal(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreativesAccountIdBuyerCreativeIdRemoveDealDealId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.creatives>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.creatives>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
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
  const mutationDefaults = getPostCreativesAccountIdBuyerCreativeIdRemoveDealDealIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPerformancereportQueryKey(
  options: Parameters<typeof client.performancereport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['performancereport', '/performancereport', keyArgs] as const
}

export function getPerformancereportQueryOptions(
  options: Parameters<typeof client.performancereport.get>[0],
) {
  return {
    queryKey: getPerformancereportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.performancereport.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePerformancereport<
  TData = Extract<
    Awaited<ReturnType<typeof client.performancereport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.performancereport.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.performancereport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.performancereport.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPerformancereportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.performancereport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPerformancereportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.performancereport.get({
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

export function getPretargetingconfigsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
) {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}', toValue(params)] as const
}

export function getPretargetingconfigsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['get']>[0],
) {
  return {
    queryKey: computed(() => getPretargetingconfigsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pretargetingconfigs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePretargetingconfigsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPretargetingconfigsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPretargetingconfigsAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pretargetingconfigs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPretargetingconfigsAccountIdMutationKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}', 'POST'] as const
}

export function getPostPretargetingconfigsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[0]
      options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPretargetingconfigsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pretargetingconfigs(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPretargetingconfigsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[0]
            options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[1]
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
  const mutationDefaults = getPostPretargetingconfigsAccountIdMutationOptions<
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

export function getPretargetingconfigsAccountIdConfigIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
) {
  return [
    'pretargetingconfigs',
    '/pretargetingconfigs/{accountId}/{configId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPretargetingconfigsAccountIdConfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>[0],
) {
  return {
    queryKey: computed(() => getPretargetingconfigsAccountIdConfigIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pretargetingconfigs(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePretargetingconfigsAccountIdConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPretargetingconfigsAccountIdConfigIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPretargetingconfigsAccountIdConfigIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pretargetingconfigs(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPretargetingconfigsAccountIdConfigIdMutationKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}/{configId}', 'PUT'] as const
}

export function getPutPretargetingconfigsAccountIdConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPretargetingconfigsAccountIdConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .pretargetingconfigs(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']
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
  const mutationDefaults = getPutPretargetingconfigsAccountIdConfigIdMutationOptions<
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

export function getDeletePretargetingconfigsAccountIdConfigIdMutationKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}/{configId}', 'DELETE'] as const
}

export function getDeletePretargetingconfigsAccountIdConfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePretargetingconfigsAccountIdConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .pretargetingconfigs(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']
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
  const mutationDefaults = getDeletePretargetingconfigsAccountIdConfigIdMutationOptions<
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

export function getPatchPretargetingconfigsAccountIdConfigIdMutationKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}/{configId}', 'PATCH'] as const
}

export function getPatchPretargetingconfigsAccountIdConfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPretargetingconfigsAccountIdConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .pretargetingconfigs(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pretargetingconfigs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pretargetingconfigs>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']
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
  const mutationDefaults = getPatchPretargetingconfigsAccountIdConfigIdMutationOptions<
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

export function getPostPrivateauctionPrivateAuctionIdUpdateproposalMutationKey() {
  return ['privateauction', '/privateauction/{privateAuctionId}/updateproposal', 'POST'] as const
}

export function getPostPrivateauctionPrivateAuctionIdUpdateproposalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.privateauction>['updateproposal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.privateauction>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.privateauction>['updateproposal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[0]
      options?: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrivateauctionPrivateAuctionIdUpdateproposalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .privateauction(toValue(params))
        .updateproposal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrivateauctionPrivateAuctionIdUpdateproposal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.privateauction>['updateproposal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.privateauction>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.privateauction>['updateproposal']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.privateauction>['updateproposal']['post']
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
  const mutationDefaults = getPostPrivateauctionPrivateAuctionIdUpdateproposalMutationOptions<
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

export function getProductsSearchQueryKey(
  options?: Parameters<typeof client.products.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/search', keyArgs] as const
}

export function getProductsSearchQueryOptions(
  options?: Parameters<typeof client.products.search.get>[0],
) {
  return {
    queryKey: getProductsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.products.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.search.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.search.get({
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

export function getProductsProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
) {
  return ['products', '/products/{productId}', toValue(params)] as const
}

export function getProductsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsProductId<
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
          ReturnType<typeof getProductsProductIdQueryKey>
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
      queryKey: computed(() => getProductsProductIdQueryKey(params)),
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

export function getPostProposalsInsertMutationKey() {
  return ['proposals', '/proposals/insert', 'POST'] as const
}

export function getPostProposalsInsertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.proposals.insert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.proposals.insert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.proposals.insert.post>[0]
      options?: Parameters<typeof client.proposals.insert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProposalsInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.proposals.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProposalsInsert<
  TError = Exclude<Awaited<ReturnType<typeof client.proposals.insert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.proposals.insert.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.proposals.insert.post>[0]
            options?: Parameters<typeof client.proposals.insert.post>[1]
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
  const mutationDefaults = getPostProposalsInsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProposalsSearchQueryKey(
  options?: Parameters<typeof client.proposals.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proposals', '/proposals/search', keyArgs] as const
}

export function getProposalsSearchQueryOptions(
  options?: Parameters<typeof client.proposals.search.get>[0],
) {
  return {
    queryKey: getProposalsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.proposals.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProposalsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.proposals.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proposals.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.proposals.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.proposals.search.get>>, { error: null }>['data'],
          ReturnType<typeof getProposalsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.proposals.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProposalsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.proposals.search.get({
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

export function getProposalsProposalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
) {
  return ['proposals', '/proposals/{proposalId}', toValue(params)] as const
}

export function getProposalsProposalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.proposals>['get']>[0],
) {
  return {
    queryKey: computed(() => getProposalsProposalIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProposalsProposalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.proposals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProposalsProposalIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .proposals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProposalsProposalIdDealsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.proposals>['deals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proposals', '/proposals/{proposalId}/deals', toValue(params), keyArgs] as const
}

export function getProposalsProposalIdDealsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.proposals>['deals']['get']>[0],
) {
  return {
    queryKey: computed(() => getProposalsProposalIdDealsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .deals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProposalsProposalIdDeals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProposalsProposalIdDealsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.proposals>['deals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProposalsProposalIdDealsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .proposals(toValue(params))
          .deals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProposalsProposalIdDealsDeleteMutationKey() {
  return ['proposals', '/proposals/{proposalId}/deals/delete', 'POST'] as const
}

export function getPostProposalsProposalIdDealsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProposalsProposalIdDealsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .deals.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProposalsProposalIdDealsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[1]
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
  const mutationDefaults = getPostProposalsProposalIdDealsDeleteMutationOptions<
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

export function getPostProposalsProposalIdDealsInsertMutationKey() {
  return ['proposals', '/proposals/{proposalId}/deals/insert', 'POST'] as const
}

export function getPostProposalsProposalIdDealsInsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['insert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProposalsProposalIdDealsInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .deals.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProposalsProposalIdDealsInsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['insert']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[1]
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
  const mutationDefaults = getPostProposalsProposalIdDealsInsertMutationOptions<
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

export function getPostProposalsProposalIdDealsUpdateMutationKey() {
  return ['proposals', '/proposals/{proposalId}/deals/update', 'POST'] as const
}

export function getPostProposalsProposalIdDealsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProposalsProposalIdDealsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .deals.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProposalsProposalIdDealsUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[1]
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
  const mutationDefaults = getPostProposalsProposalIdDealsUpdateMutationOptions<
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

export function getProposalsProposalIdNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.proposals>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proposals', '/proposals/{proposalId}/notes', toValue(params), keyArgs] as const
}

export function getProposalsProposalIdNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.proposals>['notes']['get']>[0],
) {
  return {
    queryKey: computed(() => getProposalsProposalIdNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProposalsProposalIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProposalsProposalIdNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.proposals>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProposalsProposalIdNotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .proposals(toValue(params))
          .notes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProposalsProposalIdNotesInsertMutationKey() {
  return ['proposals', '/proposals/{proposalId}/notes/insert', 'POST'] as const
}

export function getPostProposalsProposalIdNotesInsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['insert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProposalsProposalIdNotesInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .notes.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProposalsProposalIdNotesInsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['insert']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[1]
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
  const mutationDefaults = getPostProposalsProposalIdNotesInsertMutationOptions<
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

export function getPostProposalsProposalIdSetupcompleteMutationKey() {
  return ['proposals', '/proposals/{proposalId}/setupcomplete', 'POST'] as const
}

export function getPostProposalsProposalIdSetupcompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['setupcomplete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.proposals>['setupcomplete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProposalsProposalIdSetupcompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .proposals(toValue(params))
        .setupcomplete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProposalsProposalIdSetupcomplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['setupcomplete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.proposals>['setupcomplete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[1]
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
  const mutationDefaults = getPostProposalsProposalIdSetupcompleteMutationOptions<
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

export function getPutProposalsProposalIdRevisionNumberUpdateActionMutationKey() {
  return ['proposals', '/proposals/{proposalId}/{revisionNumber}/{updateAction}', 'PUT'] as const
}

export function getPutProposalsProposalIdRevisionNumberUpdateActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.proposals>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.proposals>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProposalsProposalIdRevisionNumberUpdateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .proposals(toValue(params))(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProposalsProposalIdRevisionNumberUpdateAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.proposals>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.proposals>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']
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
  const mutationDefaults = getPutProposalsProposalIdRevisionNumberUpdateActionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchProposalsProposalIdRevisionNumberUpdateActionMutationKey() {
  return ['proposals', '/proposals/{proposalId}/{revisionNumber}/{updateAction}', 'PATCH'] as const
}

export function getPatchProposalsProposalIdRevisionNumberUpdateActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.proposals>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.proposals>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProposalsProposalIdRevisionNumberUpdateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .proposals(toValue(params))(toValue(params2))(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProposalsProposalIdRevisionNumberUpdateAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.proposals>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.proposals>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']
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
  const mutationDefaults = getPatchProposalsProposalIdRevisionNumberUpdateActionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPublisherAccountIdProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.publisher>[0]>,
) {
  return ['publisher', '/publisher/{accountId}/profiles', toValue(params)] as const
}

export function getPublisherAccountIdProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.publisher>[0]>,
  options?: Parameters<ReturnType<typeof client.publisher>['profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getPublisherAccountIdProfilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .publisher(toValue(params))
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePublisherAccountIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.publisher>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublisherAccountIdProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publisher>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPublisherAccountIdProfilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .publisher(toValue(params))
          .profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
