import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostGiftcards<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.giftcards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.giftcards.post>[0]
            options: Parameters<typeof client.giftcards.post>[1]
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
    const mutationDefaults = getPostGiftcardsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGiftcardsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.giftcards._search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGiftcardsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGiftcardsGiftCardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.giftcards>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGiftcardsGiftCardIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.giftcards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardsGiftCardIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGiftcardsGiftCardIDTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcards>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.giftcards>['transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardsGiftCardIDTransactionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcards>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGiftcardsGiftCardIDTransactionsMutationOptions<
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

export function createGiftcardsGiftCardIDTransactionsTransactionID<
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
  params: () => Parameters<typeof client.giftcards>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.giftcards>['transactions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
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
  params: () => Parameters<typeof client.giftcards>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['authorization']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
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
  params: () => Parameters<typeof client.giftcards>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['cancellations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostGiftcardsGiftCardIDTransactionsTransactionIDCancellations<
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
  params: () => Parameters<typeof client.giftcards>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostGiftcardsGiftCardIDTransactionsTransactionIDCancellationsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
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
  params: () => Parameters<typeof client.giftcards>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcards>['transactions']>['settlements']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostGiftcardsGiftCardIDTransactionsTransactionIDSettlements<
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
  params: () => Parameters<typeof client.giftcards>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcards>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostGiftcardsGiftCardIDTransactionsTransactionIDSettlementsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
