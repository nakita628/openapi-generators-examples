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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.giftcards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.giftcards.post>[0]
          options: Parameters<typeof client.giftcards.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.giftcards._search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.giftcards._search.post>[0]
          options: Parameters<typeof client.giftcards._search.post>[1]
        },
        TOnMutateResult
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

export function getGiftcardsGiftCardIDQueryKey(params: Parameters<typeof client.giftcards>[0]) {
  return ['giftcards', '/giftcards/{giftCardID}', params] as const
}

export function getGiftcardsGiftCardIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: Parameters<ReturnType<typeof client.giftcards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardsGiftCardIDQueryKey>
  >({
    queryKey: getGiftcardsGiftCardIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcards(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGiftcardsGiftCardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDQueryKey>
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
      ...getGiftcardsGiftCardIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardsGiftCardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.giftcards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardsGiftCardIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGiftcardsGiftCardIDTransactionsQueryKey(
  params: Parameters<typeof client.giftcards>[0],
) {
  return ['giftcards', '/giftcards/{giftCardID}/transactions', params] as const
}

export function getGiftcardsGiftCardIDTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: Parameters<ReturnType<typeof client.giftcards>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardsGiftCardIDTransactionsQueryKey>
  >({
    queryKey: getGiftcardsGiftCardIDTransactionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcards(params)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.giftcards>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsQueryKey>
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
      ...getGiftcardsGiftCardIDTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardsGiftCardIDTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcards>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.giftcards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardsGiftCardIDTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.giftcards>[0]) {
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
      const { data, error } = await client.giftcards(params).transactions.post(body, options)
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
  params: Parameters<typeof client.giftcards>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}',
    params,
    params2,
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey>
  >({
    queryKey: getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcards(params)
        .transactions(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey>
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
      ...getGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardsGiftCardIDTransactionsTransactionID<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
    params,
    params2,
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey>
  >({
    queryKey: getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcards(params)
        .transactions(params2)
        .authorization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey>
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
      ...getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey(
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
    params,
    params2,
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryOptions<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey>
  >({
    queryKey: getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcards(params)
        .transactions(params2)
        .cancellations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey>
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
      ...getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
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
        .giftcards(params)
        .transactions(params2)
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['post']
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
) {
  return [
    'giftcards',
    '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
    params,
    params2,
  ] as const
}

export function getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryOptions<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey>
  >({
    queryKey: getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcards(params)
        .transactions(params2)
        .settlements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey>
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
      ...getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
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
        .giftcards(params)
        .transactions(params2)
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
  params: Parameters<typeof client.giftcards>[0],
  params2: Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
