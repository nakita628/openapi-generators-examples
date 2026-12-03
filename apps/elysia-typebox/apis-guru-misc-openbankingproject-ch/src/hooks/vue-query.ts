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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AccountsQueryKey(options: Parameters<typeof client.v1.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts', keyArgs] as const
}

export function getV1AccountsQueryOptions(options: Parameters<typeof client.v1.accounts.get>[0]) {
  return {
    queryKey: getV1AccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.get({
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

export function getV1AccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account-id}', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account-id}/balances', toValue(params)] as const
}

export function getV1AccountsAccountIdBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdBalancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdBalancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account-id}/transactions', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0]>,
) {
  return [
    'v1',
    '/v1/accounts/{account-id}/transactions/{transactionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdTransactionsTransactionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .transactions(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['transactions']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTransactionsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdTransactionsTransactionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ConsentsMutationKey() {
  return ['v1', '/v1/consents', 'POST'] as const
}

export function getPostV1ConsentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.consents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.consents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.consents.post>[0]
      options: Parameters<typeof client.v1.consents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.consents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Consents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.consents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.consents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.consents.post>[0]
            options: Parameters<typeof client.v1.consents.post>[1]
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
  const mutationDefaults = getPostV1ConsentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConsentsConsentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
) {
  return ['v1', '/v1/consents/{consentId}', toValue(params)] as const
}

export function getV1ConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options: Parameters<ReturnType<typeof client.v1.consents>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .consents(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .consents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ConsentsConsentIdMutationKey() {
  return ['v1', '/v1/consents/{consentId}', 'DELETE'] as const
}

export function getDeleteV1ConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.consents>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.consents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.consents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.consents>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.consents>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ConsentsConsentIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1ConsentsConsentIdAuthorisationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
) {
  return ['v1', '/v1/consents/{consentId}/authorisations', toValue(params)] as const
}

export function getV1ConsentsConsentIdAuthorisationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ConsentsConsentIdAuthorisationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .consents(toValue(params))
        .authorisations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ConsentsConsentIdAuthorisations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ConsentsConsentIdAuthorisationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ConsentsConsentIdAuthorisationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .consents(toValue(params))
          .authorisations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ConsentsConsentIdAuthorisationsMutationKey() {
  return ['v1', '/v1/consents/{consentId}/authorisations', 'POST'] as const
}

export function getPostV1ConsentsConsentIdAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConsentsConsentIdAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .consents(toValue(params))
        .authorisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConsentsConsentIdAuthorisations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.consents>['authorisations']['post']>[1]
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
  const mutationDefaults = getPostV1ConsentsConsentIdAuthorisationsMutationOptions<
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

export function getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0]>,
) {
  return [
    'v1',
    '/v1/consents/{consentId}/authorisations/{authorisationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .consents(toValue(params))
        .authorisations(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ConsentsConsentIdAuthorisationsAuthorisationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .consents(toValue(params))
          .authorisations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationKey() {
  return ['v1', '/v1/consents/{consentId}/authorisations/{authorisationId}', 'PUT'] as const
}

export function getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .consents(toValue(params))
        .authorisations(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConsentsConsentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.consents>['authorisations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v1.consents>['authorisations']>['put']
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
  const mutationDefaults = getPutV1ConsentsConsentIdAuthorisationsAuthorisationIdMutationOptions<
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

export function getV1ConsentsConsentIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
) {
  return ['v1', '/v1/consents/{consentId}/status', toValue(params)] as const
}

export function getV1ConsentsConsentIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options: Parameters<ReturnType<typeof client.v1.consents>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ConsentsConsentIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .consents(toValue(params))
        .status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ConsentsConsentIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.consents>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.consents>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ConsentsConsentIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.consents>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ConsentsConsentIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .consents(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FundsConfirmationsMutationKey() {
  return ['v1', '/v1/funds-confirmations', 'POST'] as const
}

export function getPostV1FundsConfirmationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['funds-confirmations']['post']>[0]
      options: Parameters<(typeof client.v1)['funds-confirmations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FundsConfirmationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['funds-confirmations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FundsConfirmations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['funds-confirmations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['funds-confirmations']['post']>[0]
            options: Parameters<(typeof client.v1)['funds-confirmations']['post']>[1]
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
  const mutationDefaults = getPostV1FundsConfirmationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SigningBasketsMutationKey() {
  return ['v1', '/v1/signing-baskets', 'POST'] as const
}

export function getPostV1SigningBasketsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['signing-baskets']['post']>[0]
      options: Parameters<(typeof client.v1)['signing-baskets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SigningBasketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SigningBaskets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['signing-baskets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['signing-baskets']['post']>[0]
            options: Parameters<(typeof client.v1)['signing-baskets']['post']>[1]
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
  const mutationDefaults = getPostV1SigningBasketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SigningBasketsBasketIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
) {
  return ['v1', '/v1/signing-baskets/{basketId}', toValue(params)] as const
}

export function getV1SigningBasketsBasketIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SigningBasketsBasketIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['signing-baskets'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SigningBasketsBasketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SigningBasketsBasketIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SigningBasketsBasketIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['signing-baskets'](toValue(params)).get({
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

export function getDeleteV1SigningBasketsBasketIdMutationKey() {
  return ['v1', '/v1/signing-baskets/{basketId}', 'DELETE'] as const
}

export function getDeleteV1SigningBasketsBasketIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SigningBasketsBasketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SigningBasketsBasketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1SigningBasketsBasketIdMutationOptions<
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

export function getV1SigningBasketsBasketIdAuthorisationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
) {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations', toValue(params)] as const
}

export function getV1SigningBasketsBasketIdAuthorisationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1SigningBasketsBasketIdAuthorisationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['signing-baskets'](
        toValue(params),
      ).authorisations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SigningBasketsBasketIdAuthorisations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SigningBasketsBasketIdAuthorisationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['signing-baskets'](
          toValue(params),
        ).authorisations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1SigningBasketsBasketIdAuthorisationsMutationKey() {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations', 'POST'] as const
}

export function getPostV1SigningBasketsBasketIdAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SigningBasketsBasketIdAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'](
        toValue(params),
      ).authorisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SigningBasketsBasketIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']['post']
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
  const mutationDefaults = getPostV1SigningBasketsBasketIdAuthorisationsMutationOptions<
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

export function getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0]
  >,
) {
  return [
    'v1',
    '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['signing-baskets'](toValue(params))
        .authorisations(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['signing-baskets'](toValue(params))
          .authorisations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationKey() {
  return ['v1', '/v1/signing-baskets/{basketId}/authorisations/{authorisationId}', 'PUT'] as const
}

export function getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['signing-baskets'](toValue(params))
        .authorisations(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SigningBasketsBasketIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['authorisations']>['put']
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
    getPutV1SigningBasketsBasketIdAuthorisationsAuthorisationIdMutationOptions<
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

export function getV1SigningBasketsBasketIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
) {
  return ['v1', '/v1/signing-baskets/{basketId}/status', toValue(params)] as const
}

export function getV1SigningBasketsBasketIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SigningBasketsBasketIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['signing-baskets'](toValue(params)).status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SigningBasketsBasketIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['signing-baskets']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SigningBasketsBasketIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['signing-baskets']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SigningBasketsBasketIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['signing-baskets'](toValue(params)).status.get({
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

export function getPostV1PaymentServicePaymentProductMutationKey() {
  return ['v1', '/v1/{payment-service}/{payment-product}', 'POST'] as const
}

export function getPostV1PaymentServicePaymentProductMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentServicePaymentProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params))(toValue(params2)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentServicePaymentProduct<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.v1>>['post']>[1]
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
  const mutationDefaults = getPostV1PaymentServicePaymentProductMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1PaymentServicePaymentProductPaymentIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentServicePaymentProductPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PaymentServicePaymentProductPaymentIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1PaymentServicePaymentProductPaymentIdMutationKey() {
  return ['v1', '/v1/{payment-service}/{payment-product}/{paymentId}', 'DELETE'] as const
}

export function getDeleteV1PaymentServicePaymentProductPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentServicePaymentProductPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PaymentServicePaymentProductPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['delete']>[1]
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
  const mutationDefaults = getDeleteV1PaymentServicePaymentProductPaymentIdMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        .authorisations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PaymentServicePaymentProductPaymentIdAuthorisationsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))(toValue(params2))(toValue(params3))
          .authorisations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations',
    'POST',
  ] as const
}

export function getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        .authorisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentServicePaymentProductPaymentIdAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']['post']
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
    getPostV1PaymentServicePaymentProductPaymentIdAuthorisationsMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0]
  >,
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        .authorisations(toValue(params4))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))(toValue(params2))(toValue(params3))
          .authorisations(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/authorisations/{authorisationId}',
    'PUT',
  ] as const
}

export function getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        .authorisations(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['authorisations']
              >['put']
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
    getPutV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        ['cancellation-authorisations'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1>>
                >['cancellation-authorisations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1>>
                >['cancellation-authorisations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))(toValue(params2))(toValue(params3))
          ['cancellation-authorisations'].get({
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

export function getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations',
    'POST',
  ] as const
}

export function getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1>>
          >['cancellation-authorisations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        ['cancellation-authorisations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1>>
                >['cancellation-authorisations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1>>
              >['cancellation-authorisations']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1>>
              >['cancellation-authorisations']['post']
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
    getPostV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsMutationOptions<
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

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        ['cancellation-authorisations'](toValue(params4))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.v1>>
                  >['cancellation-authorisations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.v1>>
                  >['cancellation-authorisations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))(toValue(params2))(toValue(params3))
          ['cancellation-authorisations'](toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationKey() {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/cancellation-authorisations/{authorisationId}',
    'PUT',
  ] as const
}

export function getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        ['cancellation-authorisations'](toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.v1>>
                  >['cancellation-authorisations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1>>>['cancellation-authorisations']
              >['put']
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
    getPutV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentServicePaymentProductPaymentIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
) {
  return [
    'v1',
    '/v1/{payment-service}/{payment-product}/{paymentId}/status',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1PaymentServicePaymentProductPaymentIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1PaymentServicePaymentProductPaymentIdStatusQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))(toValue(params2))(toValue(params3))
        .status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentServicePaymentProductPaymentIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1>>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentServicePaymentProductPaymentIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1>>>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PaymentServicePaymentProductPaymentIdStatusQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))(toValue(params2))(toValue(params3))
          .status.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
