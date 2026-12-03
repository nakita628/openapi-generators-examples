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

export function getGiftcardprovidersKey() {
  return ['giftcardproviders'] as const
}

export function getGiftcardprovidersQueryKey() {
  return ['giftcardproviders', '/giftcardproviders'] as const
}

export function getGiftcardprovidersQueryOptions(
  options: Parameters<typeof client.giftcardproviders.get>[0],
) {
  return {
    queryKey: getGiftcardprovidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.giftcardproviders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.giftcardproviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.giftcardproviders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardprovidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.giftcardproviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGiftcardprovidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.giftcardproviders.get({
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

export function getPutGiftcardprovidersGiftCardProviderIDMutationKey() {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderID}', 'PUT'] as const
}

export function getPutGiftcardprovidersGiftCardProviderIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>) {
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
      const { data, error } = await client.giftcardproviders(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>) {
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
      const { data, error } = await client.giftcardproviders(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>) {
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
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .giftcards.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>) {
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
        .giftcardproviders(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.giftcardproviders>['giftcards']['_search']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcardproviders(toValue(params))
          .giftcards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcardproviders(toValue(params))
          .giftcards(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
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
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['cancellations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .transactions(toValue(params3))
        .cancellations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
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
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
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
                  ReturnType<
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
                >['cancellations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcardproviders(toValue(params))
          .giftcards(toValue(params2))
          .transactions(toValue(params3))
          .cancellations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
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
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .transactions(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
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
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['settlements']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .transactions(toValue(params3))
        .settlements.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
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
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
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
                  ReturnType<
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
                >['settlements']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcardproviders(toValue(params))
          .giftcards(toValue(params2))
          .transactions(toValue(params3))
          .settlements.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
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
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .transactions(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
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
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .transactions(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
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
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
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
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcardproviders(toValue(params))
          .giftcards(toValue(params2))
          .transactions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
) {
  return [
    'giftcardproviders',
    '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
    >['authorization']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .giftcards(toValue(params2))
        .transactions(toValue(params3))
        .authorization.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.giftcardproviders>['giftcards']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.giftcardproviders>['giftcards']>['transactions']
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
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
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
                  ReturnType<
                    ReturnType<typeof client.giftcardproviders>['giftcards']
                  >['transactions']
                >['authorization']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcardproviders(toValue(params))
          .giftcards(toValue(params2))
          .transactions(toValue(params3))
          .authorization.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGiftcardprovidersGiftCardProviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
) {
  return ['giftcardproviders', '/giftcardproviders/{giftCardProviderId}', toValue(params)] as const
}

export function getGiftcardprovidersGiftCardProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  options: Parameters<ReturnType<typeof client.giftcardproviders>['get']>[0],
) {
  return {
    queryKey: computed(() => getGiftcardprovidersGiftCardProviderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .giftcardproviders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.giftcardproviders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.giftcardproviders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGiftcardprovidersGiftCardProviderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGiftcardprovidersGiftCardProviderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .giftcardproviders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
