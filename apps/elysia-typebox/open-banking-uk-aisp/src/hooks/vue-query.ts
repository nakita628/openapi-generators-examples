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

export function getAccountAccessConsentsKey() {
  return ['account-access-consents'] as const
}

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getBalancesKey() {
  return ['balances'] as const
}

export function getBeneficiariesKey() {
  return ['beneficiaries'] as const
}

export function getDirectDebitsKey() {
  return ['direct-debits'] as const
}

export function getOffersKey() {
  return ['offers'] as const
}

export function getPartyKey() {
  return ['party'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getScheduledPaymentsKey() {
  return ['scheduled-payments'] as const
}

export function getStandingOrdersKey() {
  return ['standing-orders'] as const
}

export function getStatementsKey() {
  return ['statements'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getPostAccountAccessConsentsMutationKey() {
  return ['account-access-consents', '/account-access-consents', 'POST'] as const
}

export function getPostAccountAccessConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['account-access-consents']['post']>[0]
      options: Parameters<(typeof client)['account-access-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountAccessConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-access-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountAccessConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-access-consents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['account-access-consents']['post']>[0]
            options: Parameters<(typeof client)['account-access-consents']['post']>[1]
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
  const mutationDefaults = getPostAccountAccessConsentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountAccessConsentsConsentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['account-access-consents']>[0]>,
) {
  return [
    'account-access-consents',
    '/account-access-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getAccountAccessConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['account-access-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['account-access-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountAccessConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['account-access-consents'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountAccessConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['account-access-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountAccessConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['account-access-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountAccessConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['account-access-consents'](toValue(params)).get({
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

export function getDeleteAccountAccessConsentsConsentIdMutationKey() {
  return ['account-access-consents', '/account-access-consents/{ConsentId}', 'DELETE'] as const
}

export function getDeleteAccountAccessConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['account-access-consents']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountAccessConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-access-consents'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountAccessConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['account-access-consents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['account-access-consents']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['account-access-consents']>['delete']>[1]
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
  const mutationDefaults = getDeleteAccountAccessConsentsConsentIdMutationOptions<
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

export function getAccountsQueryKey() {
  return ['accounts', '/accounts'] as const
}

export function getAccountsQueryOptions(options: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.get({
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

export function getAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}', toValue(params)] as const
}

export function getAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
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
          ReturnType<typeof getAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/balances', toValue(params)] as const
}

export function getAccountsAccountIdBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdBalancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdBalancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdBeneficiariesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/beneficiaries', toValue(params)] as const
}

export function getAccountsAccountIdBeneficiariesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['beneficiaries']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdBeneficiariesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .beneficiaries.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdBeneficiaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['beneficiaries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdBeneficiariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['beneficiaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdBeneficiariesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .beneficiaries.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdDirectDebitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/direct-debits', toValue(params)] as const
}

export function getAccountsAccountIdDirectDebitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['direct-debits']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdDirectDebitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        ['direct-debits'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdDirectDebits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['direct-debits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdDirectDebitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['direct-debits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdDirectDebitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          ['direct-debits'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdOffersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/offers', toValue(params)] as const
}

export function getAccountsAccountIdOffersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['offers']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdOffersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .offers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdOffers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['offers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdOffersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdOffersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .offers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdPartiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/parties', toValue(params)] as const
}

export function getAccountsAccountIdPartiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['parties']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdPartiesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .parties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['parties']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdPartiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['parties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdPartiesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .parties.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdPartyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/party', toValue(params)] as const
}

export function getAccountsAccountIdPartyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['party']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdPartyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .party.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdParty<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['party']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdPartyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['party']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdPartyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .party.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdProductQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/product', toValue(params)] as const
}

export function getAccountsAccountIdProductQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['product']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdProductQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .product.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdProduct<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['product']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdProductQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['product']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdProductQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .product.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdScheduledPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/scheduled-payments', toValue(params)] as const
}

export function getAccountsAccountIdScheduledPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['scheduled-payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdScheduledPaymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        ['scheduled-payments'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdScheduledPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['scheduled-payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdScheduledPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['scheduled-payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdScheduledPaymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          ['scheduled-payments'].get({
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

export function getAccountsAccountIdStandingOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{AccountId}/standing-orders', toValue(params)] as const
}

export function getAccountsAccountIdStandingOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['standing-orders']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdStandingOrdersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        ['standing-orders'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdStandingOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['standing-orders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdStandingOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['standing-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdStandingOrdersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          ['standing-orders'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AccountId}/statements', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdStatementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['statements']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdStatementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .statements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdStatements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['statements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdStatementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdStatementsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .statements.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsStatementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
) {
  return [
    'accounts',
    '/accounts/{AccountId}/statements/{StatementId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountIdStatementsStatementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdStatementsStatementIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .statements(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdStatementsStatementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdStatementsStatementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.accounts>['statements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdStatementsStatementIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .statements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsStatementIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
) {
  return [
    'accounts',
    '/accounts/{AccountId}/statements/{StatementId}/file',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountIdStatementsStatementIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountsAccountIdStatementsStatementIdFileQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .statements(toValue(params2))
        .file.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdStatementsStatementIdFile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdStatementsStatementIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['statements']>['file']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountsAccountIdStatementsStatementIdFileQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .statements(toValue(params2))
          .file.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdStatementsStatementIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
) {
  return [
    'accounts',
    '/accounts/{AccountId}/statements/{StatementId}/transactions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAccountsAccountIdStatementsStatementIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAccountsAccountIdStatementsStatementIdTransactionsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .statements(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdStatementsStatementIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['statements']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdStatementsStatementIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['statements']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAccountsAccountIdStatementsStatementIdTransactionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .statements(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsAccountIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{AccountId}/transactions', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalancesQueryKey() {
  return ['balances', '/balances'] as const
}

export function getBalancesQueryOptions(options: Parameters<typeof client.balances.get>[0]) {
  return {
    queryKey: getBalancesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.balances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBalances<
  TData = Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.balances.get>>, { error: null }>['data'],
          ReturnType<typeof getBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBalancesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.balances.get({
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

export function getBeneficiariesQueryKey() {
  return ['beneficiaries', '/beneficiaries'] as const
}

export function getBeneficiariesQueryOptions(
  options: Parameters<typeof client.beneficiaries.get>[0],
) {
  return {
    queryKey: getBeneficiariesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.beneficiaries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBeneficiaries<
  TData = Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beneficiaries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.beneficiaries.get>>, { error: null }>['data'],
          ReturnType<typeof getBeneficiariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.beneficiaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBeneficiariesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.beneficiaries.get({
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

export function getDirectDebitsQueryKey() {
  return ['direct-debits', '/direct-debits'] as const
}

export function getDirectDebitsQueryOptions(
  options: Parameters<(typeof client)['direct-debits']['get']>[0],
) {
  return {
    queryKey: getDirectDebitsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['direct-debits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDirectDebits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['direct-debits']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['direct-debits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDirectDebitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['direct-debits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDirectDebitsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['direct-debits'].get({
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

export function getOffersQueryKey() {
  return ['offers', '/offers'] as const
}

export function getOffersQueryOptions(options: Parameters<typeof client.offers.get>[0]) {
  return {
    queryKey: getOffersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOffers<
  TData = Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.offers.get>>, { error: null }>['data'],
          ReturnType<typeof getOffersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOffersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers.get({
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

export function getPartyQueryKey() {
  return ['party', '/party'] as const
}

export function getPartyQueryOptions(options: Parameters<typeof client.party.get>[0]) {
  return {
    queryKey: getPartyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.party.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParty<
  TData = Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.party.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.party.get>>, { error: null }>['data'],
          ReturnType<typeof getPartyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.party.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPartyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.party.get({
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

export function getProductsQueryKey() {
  return ['products', '/products'] as const
}

export function getProductsQueryOptions(options: Parameters<typeof client.products.get>[0]) {
  return {
    queryKey: getProductsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.get({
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

export function getScheduledPaymentsQueryKey() {
  return ['scheduled-payments', '/scheduled-payments'] as const
}

export function getScheduledPaymentsQueryOptions(
  options: Parameters<(typeof client)['scheduled-payments']['get']>[0],
) {
  return {
    queryKey: getScheduledPaymentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['scheduled-payments'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScheduledPayments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['scheduled-payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduledPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['scheduled-payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduledPaymentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['scheduled-payments'].get({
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

export function getStandingOrdersQueryKey() {
  return ['standing-orders', '/standing-orders'] as const
}

export function getStandingOrdersQueryOptions(
  options: Parameters<(typeof client)['standing-orders']['get']>[0],
) {
  return {
    queryKey: getStandingOrdersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['standing-orders'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStandingOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['standing-orders']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['standing-orders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStandingOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['standing-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStandingOrdersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['standing-orders'].get({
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

export function getStatementsQueryKey(options: Parameters<typeof client.statements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statements', '/statements', keyArgs] as const
}

export function getStatementsQueryOptions(options: Parameters<typeof client.statements.get>[0]) {
  return {
    queryKey: getStatementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatements<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
          ReturnType<typeof getStatementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statements.get({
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

export function getTransactionsQueryKey(options: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions(
  options: Parameters<typeof client.transactions.get>[0],
) {
  return {
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactions.get({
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
