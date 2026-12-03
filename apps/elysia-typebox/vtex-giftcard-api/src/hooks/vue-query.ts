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

export function getGiftcardsKey() {
  return ['giftcards'] as const
}

export function getPostGiftcardsMutationKey() {
  return ['giftcards', '/giftcards', 'POST'] as const
}

export function getPostGiftcardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.giftcards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.giftcards.post>[0]
      options: Parameters<typeof client.giftcards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGiftcardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.giftcards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGiftcards<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.giftcards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.giftcards.post>[0]
            options: Parameters<typeof client.giftcards.post>[1]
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
  const mutationDefaults = getPostGiftcardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGiftcardsSearchMutationKey() {
  return ['giftcards', '/giftcards/_search', 'POST'] as const
}

export function getPostGiftcardsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards._search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.giftcards._search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.giftcards._search.post>[0]
      options: Parameters<typeof client.giftcards._search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGiftcardsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.giftcards._search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGiftcardsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards._search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.giftcards._search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.giftcards._search.post>[0]
            options: Parameters<typeof client.giftcards._search.post>[1]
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
  const mutationDefaults = getPostGiftcardsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGiftcardsGiftCardIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
) {
  return ['giftcards', '/giftcards/{giftCardID}', toValue(params)] as const
}

export function getGiftcardsGiftCardIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  options: Parameters<ReturnType<typeof client.giftcards>['get']>[0],
) {
  return {
    queryKey: computed(() => getGiftcardsGiftCardIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGiftcardsGiftCardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardsGiftCardIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.giftcards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGiftcardsGiftCardIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGiftcardsGiftCardIDTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
) {
  return ['giftcards', '/giftcards/{giftCardID}/transactions', toValue(params)] as const
}

export function getGiftcardsGiftCardIDTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  options: Parameters<ReturnType<typeof client.giftcards>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getGiftcardsGiftCardIDTransactionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGiftcardsGiftCardIDTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.giftcards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGiftcardsGiftCardIDTransactionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcards(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGiftcardsGiftCardIDTransactionsMutationKey() {
  return ['giftcards', '/giftcards/{giftCardID}/transactions', 'POST'] as const
}

export function getPostGiftcardsGiftCardIDTransactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[0]
      options: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGiftcardsGiftCardIDTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[0]
            options: Parameters<ReturnType<typeof client.giftcards>['transactions']['post']>[1]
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
  const mutationDefaults = getPostGiftcardsGiftCardIDTransactionsMutationOptions<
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

export function getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGiftcardsGiftCardIDTransactionsTransactionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcards(toValue(params))
          .transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions(toValue(params2))
        .authorization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.giftcards>['transactions']
                >['authorization']['get']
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
                  ReturnType<typeof client.giftcards>['transactions']
                >['authorization']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcards(toValue(params))
          .transactions(toValue(params2))
          .authorization.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions(toValue(params2))
        .cancellations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.giftcards>['transactions']
                >['cancellations']['get']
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
                  ReturnType<typeof client.giftcards>['transactions']
                >['cancellations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcards(toValue(params))
          .transactions(toValue(params2))
          .cancellations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGiftcardsGiftCardIDTransactionsTransactionIDCancellationsMutationKey() {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
    'POST',
  ] as const
}

export function getPostGiftcardsGiftCardIDTransactionsTransactionIDCancellationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGiftcardsGiftCardIDTransactionsTransactionIDCancellationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions(toValue(params2))
        .cancellations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.giftcards>['transactions']
                >['cancellations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.giftcards>['transactions']
              >['cancellations']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.giftcards>['transactions']
              >['cancellations']['post']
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
    getPostGiftcardsGiftCardIDTransactionsTransactionIDCancellationsMutationOptions<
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

export function getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions(toValue(params2))
        .settlements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.giftcards>['transactions']
                >['settlements']['get']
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
                  ReturnType<typeof client.giftcards>['transactions']
                >['settlements']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcards(toValue(params))
          .transactions(toValue(params2))
          .settlements.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGiftcardsGiftCardIDTransactionsTransactionIDSettlementsMutationKey() {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
    'POST',
  ] as const
}

export function getPostGiftcardsGiftCardIDTransactionsTransactionIDSettlementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGiftcardsGiftCardIDTransactionsTransactionIDSettlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .giftcards(toValue(params))
        .transactions(toValue(params2))
        .settlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.giftcards>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.giftcards>['transactions']
                >['settlements']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['post']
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
    getPostGiftcardsGiftCardIDTransactionsTransactionIDSettlementsMutationOptions<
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
