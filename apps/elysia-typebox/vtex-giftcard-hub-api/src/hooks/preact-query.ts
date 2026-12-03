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

export function useGiftcardproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.giftcardproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.giftcardproviders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardprovidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.giftcardproviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGiftcardprovidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGiftcardproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.giftcardproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.giftcardproviders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.giftcardproviders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGiftcardprovidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.giftcardproviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGiftcardprovidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePutGiftcardprovidersGiftCardProviderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGiftcardprovidersGiftCardProviderIDMutationOptions<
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

export function useDeleteGiftcardprovidersGiftCardProviderID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGiftcardprovidersGiftCardProviderIDMutationOptions<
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

export function usePostGiftcardprovidersGiftCardProviderIDGiftcards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGiftcardprovidersGiftCardProviderIDGiftcardsMutationOptions<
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

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.giftcardproviders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGiftcardprovidersGiftCardProviderIDGiftcardsSearchMutationOptions<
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

export function useGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsMutationOptions<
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

export function useGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsMutationOptions<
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

export function useGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsMutationOptions<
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

export function useGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useGiftcardprovidersGiftCardProviderId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGiftcardprovidersGiftCardProviderId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGiftcardprovidersGiftCardProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
