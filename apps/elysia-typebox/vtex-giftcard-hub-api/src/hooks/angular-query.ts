import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGiftcardprovidersKey() {
  return ['giftcardproviders'] as const
}

export function getGiftcardprovidersQueryKey() {
  return ['giftcardproviders', '/giftcardproviders'] as const
}

export function getGiftcardprovidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.giftcardproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.giftcardproviders.get>>['error'], null>,
>(options: Parameters<typeof client.giftcardproviders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardprovidersQueryKey>
  >({
    queryKey: getGiftcardprovidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.giftcardproviders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.giftcardproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.giftcardproviders.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardprovidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.giftcardproviders.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGiftcardprovidersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutGiftcardprovidersGiftCardProviderIDMutationKey() {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderID}', 'PUT'] as const
}

export function getPutGiftcardprovidersGiftCardProviderIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.giftcardproviders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[0]
      options: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGiftcardprovidersGiftCardProviderIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.giftcardproviders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutGiftcardprovidersGiftCardProviderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[0]
          options: Parameters<ReturnType<typeof client.giftcardproviders>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGiftcardprovidersGiftCardProviderIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGiftcardprovidersGiftCardProviderIDMutationKey() {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderID}', 'DELETE'] as const
}

export function getDeleteGiftcardprovidersGiftCardProviderIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.giftcardproviders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[0]
      options: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGiftcardprovidersGiftCardProviderIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.giftcardproviders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGiftcardprovidersGiftCardProviderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[0]
          options: Parameters<ReturnType<typeof client.giftcardproviders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGiftcardprovidersGiftCardProviderIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsMutationKey() {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderID}/giftcards', 'POST'] as const
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.giftcardproviders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[0]
      options: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGiftcardprovidersGiftCardProviderIDGiftcardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.giftcardproviders(params).giftcards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGiftcardprovidersGiftCardProviderIDGiftcards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[0]
          options: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGiftcardprovidersGiftCardProviderIDGiftcardsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsSearchMutationKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/_search',
    'POST',
  ] as const
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.giftcardproviders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGiftcardprovidersGiftCardProviderIDGiftcardsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards._search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGiftcardprovidersGiftCardProviderIDGiftcardsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGiftcardprovidersGiftCardProviderIDGiftcardsSearchMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}',
    params,
    params2,
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryKey>
  >({
    queryKey: getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
    params,
    params2,
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.giftcardproviders>['giftcards']
          >['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey>
  >({
    queryKey: getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.giftcardproviders>['giftcards']
              >['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsMutationKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
    'POST',
  ] as const
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.giftcardproviders>['giftcards']
          >['transactions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.giftcardproviders>['giftcards']
              >['transactions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.giftcardproviders>['giftcards']
            >['transactions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
    params,
    params2,
    params3,
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['cancellations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['cancellations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryKey
    >
  >({
    queryKey:
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions(params3)
        .cancellations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['cancellations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['cancellations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsMutationKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
    'POST',
  ] as const
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['cancellations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions(params3)
        .cancellations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['cancellations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['cancellations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['cancellations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
    params,
    params2,
    params3,
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['settlements']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['settlements']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryKey
    >
  >({
    queryKey:
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions(params3)
        .settlements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['settlements']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['settlements']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsMutationKey() {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
    'POST',
  ] as const
}

export function getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['settlements']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions(params3)
        .settlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['settlements']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['settlements']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
            >['settlements']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}',
    params,
    params2,
    params3,
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryKey
    >
  >({
    queryKey:
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
    params,
    params2,
    params3,
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['authorization']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['authorization']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  params2: Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['authorization']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
          >['authorization']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey
    >
  >({
    queryKey:
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .giftcards(params2)
        .transactions(params3)
        .authorization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['authorization']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
        >['authorization']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  params2: () => Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
              >['authorization']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
      >['authorization']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getGiftcardprovidersGiftCardProviderIdQueryKey(
  params: Parameters<typeof client.giftcardproviders>[0],
) {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderId}', params] as const
}

export function getGiftcardprovidersGiftCardProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options: Parameters<ReturnType<typeof client.giftcardproviders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGiftcardprovidersGiftCardProviderIdQueryKey>
  >({
    queryKey: getGiftcardprovidersGiftCardProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .giftcardproviders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGiftcardprovidersGiftCardProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.giftcardproviders>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardprovidersGiftCardProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.giftcardproviders>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGiftcardprovidersGiftCardProviderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
