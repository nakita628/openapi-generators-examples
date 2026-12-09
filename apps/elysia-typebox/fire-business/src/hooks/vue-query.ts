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

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getPostV1AppsAccesstokensMutationKey() {
  return ['v1', '/v1/apps/accesstokens', 'POST'] as const
}

export function getPostV1AppsAccesstokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.apps.accesstokens.post>[0]
      options?: Parameters<typeof client.v1.apps.accesstokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsAccesstokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps.accesstokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsAccesstokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.apps.accesstokens.post>[0]
            options?: Parameters<typeof client.v1.apps.accesstokens.post>[1]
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
  const mutationDefaults = getPostV1AppsAccesstokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsQueryKey() {
  return ['v1', '/v1/accounts'] as const
}

export function getV1AccountsQueryOptions(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  return {
    queryKey: getV1AccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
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
  options?: {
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
    options?: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.get({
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

export function getPostV1AccountsMutationKey() {
  return ['v1', '/v1/accounts', 'POST'] as const
}

export function getPostV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.accounts.post>[0]
      options?: Parameters<typeof client.v1.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.accounts.post>[0]
            options?: Parameters<typeof client.v1.accounts.post>[1]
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
  const mutationDefaults = getPostV1AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AccountsQueryKey() {
  return ['v2', '/v2/accounts'] as const
}

export function getV2AccountsQueryOptions(options?: Parameters<typeof client.v2.accounts.get>[0]) {
  return {
    queryKey: getV2AccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.accounts.get({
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

export function getV2AccountsIcanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
) {
  return ['v2', '/v2/accounts/{ican}', toValue(params)] as const
}

export function getV2AccountsIcanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AccountsIcanQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountsIcan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountsIcanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AccountsIcanQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2AccountsIcanMutationKey() {
  return ['v2', '/v2/accounts/{ican}', 'PUT'] as const
}

export function getPutV2AccountsIcanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsIcanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AccountsIcan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.accounts>['put']>[1]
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
  const mutationDefaults = getPutV2AccountsIcanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2AccountsIcanInternationaldetailsMutationKey() {
  return ['v2', '/v2/accounts/{ican}/internationaldetails', 'PUT'] as const
}

export function getPutV2AccountsIcanInternationaldetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsIcanInternationaldetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .accounts(toValue(params))
        .internationaldetails.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AccountsIcanInternationaldetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v2.accounts>['internationaldetails']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.accounts>['internationaldetails']['put']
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
  const mutationDefaults = getPutV2AccountsIcanInternationaldetailsMutationOptions<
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

export function getV2ActivitiesQueryKey() {
  return ['v2', '/v2/activities'] as const
}

export function getV2ActivitiesQueryOptions(
  options?: Parameters<typeof client.v2.activities.get>[0],
) {
  return {
    queryKey: getV2ActivitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Activities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ActivitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.activities.get({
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

export function getV1AccountsIcanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{ican}', toValue(params)] as const
}

export function getV1AccountsIcanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsIcanQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsIcan<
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
  options?: {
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
          ReturnType<typeof getV1AccountsIcanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsIcanQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3AccountsIcanTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/accounts/{ican}/transactions', toValue(params), keyArgs] as const
}

export function getV3AccountsIcanTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.accounts>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3AccountsIcanTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .accounts(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3AccountsIcanTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3AccountsIcanTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3AccountsIcanTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .accounts(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CardsQueryKey() {
  return ['v1', '/v1/cards'] as const
}

export function getV1CardsQueryOptions(options?: Parameters<typeof client.v1.cards.get>[0]) {
  return {
    queryKey: getV1CardsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Cards<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CardsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.cards.get({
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

export function getPostV1CardsMutationKey() {
  return ['v1', '/v1/cards', 'POST'] as const
}

export function getPostV1CardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cards.post>[0]
      options?: Parameters<typeof client.v1.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.cards.post>[0]
            options?: Parameters<typeof client.v1.cards.post>[1]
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
  const mutationDefaults = getPostV1CardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MeCardsCardIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.me.cards>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/me/cards/{cardId}/transactions', toValue(params), keyArgs] as const
}

export function getV1MeCardsCardIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.me.cards>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MeCardsCardIdTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.me
        .cards(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MeCardsCardIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MeCardsCardIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.cards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MeCardsCardIdTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.me
          .cards(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MeCardsCardIdBlockMutationKey() {
  return ['v1', '/v1/me/cards/{cardId}/block', 'POST'] as const
}

export function getPostV1MeCardsCardIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.me.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MeCardsCardIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.cards(toValue(params)).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MeCardsCardIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[1]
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
  const mutationDefaults = getPostV1MeCardsCardIdBlockMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1MeCardsCardIdUnblockMutationKey() {
  return ['v1', '/v1/me/cards/{cardId}/unblock', 'POST'] as const
}

export function getPostV1MeCardsCardIdUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.me.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MeCardsCardIdUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.cards(toValue(params)).unblock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MeCardsCardIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[1]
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
  const mutationDefaults = getPostV1MeCardsCardIdUnblockMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1PaymentrequestsMutationKey() {
  return ['v1', '/v1/paymentrequests', 'POST'] as const
}

export function getPostV1PaymentrequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentrequests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.paymentrequests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.paymentrequests.post>[0]
      options?: Parameters<typeof client.v1.paymentrequests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentrequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.paymentrequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Paymentrequests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentrequests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.paymentrequests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.paymentrequests.post>[0]
            options?: Parameters<typeof client.v1.paymentrequests.post>[1]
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
  const mutationDefaults = getPostV1PaymentrequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentrequestsPaymentRequestCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.paymentrequests>[0]>,
) {
  return ['v1', '/v1/paymentrequests/{paymentRequestCode}', toValue(params)] as const
}

export function getV1PaymentrequestsPaymentRequestCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.paymentrequests>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.paymentrequests>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PaymentrequestsPaymentRequestCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .paymentrequests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentrequestsPaymentRequestCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.paymentrequests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentrequestsPaymentRequestCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.paymentrequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PaymentrequestsPaymentRequestCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .paymentrequests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
) {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/payments', toValue(params)] as const
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .paymentrequests(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentrequestsPaymentRequestCodePayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .paymentrequests(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
) {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/reports', toValue(params)] as const
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .paymentrequests(toValue(params))
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentrequestsPaymentRequestCodeReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .paymentrequests(toValue(params))
          .reports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentrequestsSentQueryKey() {
  return ['v2', '/v2/paymentrequests/sent'] as const
}

export function getV2PaymentrequestsSentQueryOptions(
  options?: Parameters<typeof client.v2.paymentrequests.sent.get>[0],
) {
  return {
    queryKey: getV2PaymentrequestsSentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.paymentrequests.sent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentrequestsSent<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentrequestsSentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.paymentrequests.sent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PaymentrequestsSentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.paymentrequests.sent.get({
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

export function getV2PaymentrequestsPaymentRequestCodePublicQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
) {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/public', toValue(params)] as const
}

export function getV2PaymentrequestsPaymentRequestCodePublicQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['public']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePublicQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .paymentrequests(toValue(params))
        .public.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentrequestsPaymentRequestCodePublic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePublicQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .paymentrequests(toValue(params))
          .public.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2FxRateQueryKey(options: Parameters<typeof client.v2.fx.rate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/fx/rate', keyArgs] as const
}

export function getV2FxRateQueryOptions(options: Parameters<typeof client.v2.fx.rate.get>[0]) {
  return {
    queryKey: getV2FxRateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.fx.rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2FxRate<
  TData = Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fx.rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
          ReturnType<typeof getV2FxRateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.fx.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2FxRateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.fx.rate.get({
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

export function getV2LimitsQueryKey() {
  return ['v2', '/v2/limits'] as const
}

export function getV2LimitsQueryOptions(options?: Parameters<typeof client.v2.limits.get>[0]) {
  return {
    queryKey: getV2LimitsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Limits<
  TData = Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
          ReturnType<typeof getV2LimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LimitsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.limits.get({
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

export function getV2WebhooksWebhookIdEventsEventTestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.webhooks>['events']>[0]>,
) {
  return [
    'v2',
    '/v2/webhooks/{webhookId}/events/{event}/test',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2WebhooksWebhookIdEventsEventTestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.webhooks>['events']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2WebhooksWebhookIdEventsEventTestQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .webhooks(toValue(params))
        .events(toValue(params2))
        .test.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WebhooksWebhookIdEventsEventTest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.webhooks>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WebhooksWebhookIdEventsEventTestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WebhooksWebhookIdEventsEventTestQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .webhooks(toValue(params))
          .events(toValue(params2))
          .test.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey() {
  return ['v2', '/v2/webhooks'] as const
}

export function getV2WebhooksQueryOptions(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  return {
    queryKey: getV2WebhooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getV2WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WebhooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.webhooks.get({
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

export function getV2BatchesBatchUuidNewpayeesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
) {
  return ['v2', '/v2/batches/{batchUuid}/newpayees', toValue(params)] as const
}

export function getV2BatchesBatchUuidNewpayeesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.batches>['newpayees']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BatchesBatchUuidNewpayeesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .batches(toValue(params))
        .newpayees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BatchesBatchUuidNewpayees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BatchesBatchUuidNewpayeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.batches>['newpayees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BatchesBatchUuidNewpayeesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .batches(toValue(params))
          .newpayees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
) {
  return ['v2', '/v2/payments/{paymentUuid}', toValue(params)] as const
}

export function getV2PaymentsPaymentUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentsPaymentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AspspsQueryKey(options?: Parameters<typeof client.v1.aspsps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/aspsps', keyArgs] as const
}

export function getV1AspspsQueryOptions(options?: Parameters<typeof client.v1.aspsps.get>[0]) {
  return {
    queryKey: getV1AspspsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.aspsps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Aspsps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.aspsps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AspspsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.aspsps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AspspsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.aspsps.get({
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

export function getV1UsersQueryKey() {
  return ['v1', '/v1/users'] as const
}

export function getV1UsersQueryOptions(options?: Parameters<typeof client.v1.users.get>[0]) {
  return {
    queryKey: getV1UsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.get({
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

export function getV1UsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
) {
  return ['v1', '/v1/users/{userId}', toValue(params)] as const
}

export function getV1UsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsQueryKey() {
  return ['v1', '/v1/apps'] as const
}

export function getV1AppsQueryOptions(options?: Parameters<typeof client.v1.apps.get>[0]) {
  return {
    queryKey: getV1AppsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.apps.get({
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

export function getPostV1AppsMutationKey() {
  return ['v1', '/v1/apps', 'POST'] as const
}

export function getPostV1AppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.apps.post>[0]
      options?: Parameters<typeof client.v1.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.apps.post>[0]
            options?: Parameters<typeof client.v1.apps.post>[1]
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
  const mutationDefaults = getPostV1AppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{applicationId}/permissions', toValue(params)] as const
}

export function getV1AppsApplicationIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsApplicationIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsApplicationIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsPermissionsQueryKey() {
  return ['v1', '/v1/apps/permissions'] as const
}

export function getV1AppsPermissionsQueryOptions(
  options?: Parameters<typeof client.v1.apps.permissions.get>[0],
) {
  return {
    queryKey: getV1AppsPermissionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.apps.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppsPermissionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.apps.permissions.get({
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

export function getV1PayeesQueryKey(options?: Parameters<typeof client.v1.payees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payees', keyArgs] as const
}

export function getV1PayeesQueryOptions(options?: Parameters<typeof client.v1.payees.get>[0]) {
  return {
    queryKey: getV1PayeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.payees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Payees<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
          ReturnType<typeof getV1PayeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PayeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.payees.get({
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

export function getV1PayeesPayeeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payees>[0]>,
) {
  return ['v1', '/v1/payees/{payeeId}', toValue(params)] as const
}

export function getV1PayeesPayeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payees>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.payees>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PayeesPayeeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .payees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PayeesPayeeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PayeesPayeeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .payees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PayeesPayeeIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payees>[0]>,
) {
  return ['v1', '/v1/payees/{payeeId}/transactions', toValue(params)] as const
}

export function getV1PayeesPayeeIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payees>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.payees>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PayeesPayeeIdTransactionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .payees(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PayeesPayeeIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PayeesPayeeIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payees>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PayeesPayeeIdTransactionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .payees(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DirectdebitsQueryKey(
  options: Parameters<typeof client.v1.directdebits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/directdebits', keyArgs] as const
}

export function getV1DirectdebitsQueryOptions(
  options: Parameters<typeof client.v1.directdebits.get>[0],
) {
  return {
    queryKey: getV1DirectdebitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.directdebits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Directdebits<
  TData = Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.directdebits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DirectdebitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.directdebits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DirectdebitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.directdebits.get({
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

export function getV1DirectdebitsDirectDebitUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.directdebits>[0]>,
) {
  return ['v1', '/v1/directdebits/{directDebitUuid}', toValue(params)] as const
}

export function getV1DirectdebitsDirectDebitUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.directdebits>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.directdebits>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DirectdebitsDirectDebitUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .directdebits(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DirectdebitsDirectDebitUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.directdebits>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DirectdebitsDirectDebitUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.directdebits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DirectdebitsDirectDebitUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .directdebits(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DirectdebitsDirectDebitUuidRejectMutationKey() {
  return ['v1', '/v1/directdebits/{directDebitUuid}/reject', 'POST'] as const
}

export function getPostV1DirectdebitsDirectDebitUuidRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.directdebits>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DirectdebitsDirectDebitUuidRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .directdebits(toValue(params))
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DirectdebitsDirectDebitUuidReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.directdebits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[1]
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
  const mutationDefaults = getPostV1DirectdebitsDirectDebitUuidRejectMutationOptions<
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

export function getV1MandatesQueryKey() {
  return ['v1', '/v1/mandates'] as const
}

export function getV1MandatesQueryOptions(options?: Parameters<typeof client.v1.mandates.get>[0]) {
  return {
    queryKey: getV1MandatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.mandates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Mandates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.mandates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MandatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.mandates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MandatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.mandates.get({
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

export function getV1MandatesMandateUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>,
) {
  return ['v1', '/v1/mandates/{mandateUuid}', toValue(params)] as const
}

export function getV1MandatesMandateUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.mandates>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MandatesMandateUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .mandates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MandatesMandateUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MandatesMandateUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.mandates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MandatesMandateUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .mandates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1MandatesMandateUuidMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}', 'PUT'] as const
}

export function getPutV1MandatesMandateUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.mandates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MandatesMandateUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MandatesMandateUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.mandates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.mandates>['put']>[1]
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
  const mutationDefaults = getPutV1MandatesMandateUuidMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1MandatesMandateUuidCancelMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}/cancel', 'POST'] as const
}

export function getPostV1MandatesMandateUuidCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MandatesMandateUuidCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[1]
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
  const mutationDefaults = getPostV1MandatesMandateUuidCancelMutationOptions<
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

export function getPostV1MandatesMandateUuidActivateMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}/activate', 'POST'] as const
}

export function getPostV1MandatesMandateUuidActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(toValue(params)).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MandatesMandateUuidActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[1]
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
  const mutationDefaults = getPostV1MandatesMandateUuidActivateMutationOptions<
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

export function getV1BatchesQueryKey(options?: Parameters<typeof client.v1.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches', keyArgs] as const
}

export function getV1BatchesQueryOptions(options?: Parameters<typeof client.v1.batches.get>[0]) {
  return {
    queryKey: getV1BatchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.batches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Batches<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BatchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.batches.get({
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

export function getPostV1BatchesMutationKey() {
  return ['v1', '/v1/batches', 'POST'] as const
}

export function getPostV1BatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.batches.post>[0]
      options?: Parameters<typeof client.v1.batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.batches.post>[0]
            options?: Parameters<typeof client.v1.batches.post>[1]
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
  const mutationDefaults = getPostV1BatchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesBatchUuidInternaltransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches/{batchUuid}/internaltransfers', toValue(params), keyArgs] as const
}

export function getV1BatchesBatchUuidInternaltransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidInternaltransfersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .internaltransfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BatchesBatchUuidInternaltransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1BatchesBatchUuidInternaltransfersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .batches(toValue(params))
          .internaltransfers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchUuidInternaltransfersMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/internaltransfers', 'POST'] as const
}

export function getPostV1BatchesBatchUuidInternaltransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchUuidInternaltransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .internaltransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchesBatchUuidInternaltransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.batches>['internaltransfers']['post']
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
  const mutationDefaults = getPostV1BatchesBatchUuidInternaltransfersMutationOptions<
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

export function getV1BatchesBatchUuidBanktransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches/{batchUuid}/banktransfers', toValue(params), keyArgs] as const
}

export function getV1BatchesBatchUuidBanktransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidBanktransfersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .banktransfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BatchesBatchUuidBanktransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BatchesBatchUuidBanktransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesBatchUuidBanktransfersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .batches(toValue(params))
          .banktransfers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchUuidBanktransfersMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/banktransfers', 'POST'] as const
}

export function getPostV1BatchesBatchUuidBanktransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchUuidBanktransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .banktransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchesBatchUuidBanktransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[1]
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
  const mutationDefaults = getPostV1BatchesBatchUuidBanktransfersMutationOptions<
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

export function getV2BatchesBatchUuidInternationaltransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/batches/{batchUuid}/internationaltransfers', toValue(params), keyArgs] as const
}

export function getV2BatchesBatchUuidInternationaltransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BatchesBatchUuidInternationaltransfersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .batches(toValue(params))
        .internationaltransfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BatchesBatchUuidInternationaltransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2BatchesBatchUuidInternationaltransfersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .batches(toValue(params))
          .internationaltransfers.get({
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

export function getPostV2BatchesBatchUuidInternationaltransfersMutationKey() {
  return ['v2', '/v2/batches/{batchUuid}/internationaltransfers', 'POST'] as const
}

export function getPostV2BatchesBatchUuidInternationaltransfersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.batches>['internationaltransfers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BatchesBatchUuidInternationaltransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .batches(toValue(params))
        .internationaltransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BatchesBatchUuidInternationaltransfers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.batches>['internationaltransfers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.batches>['internationaltransfers']['post']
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
  const mutationDefaults = getPostV2BatchesBatchUuidInternationaltransfersMutationOptions<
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

export function getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/internaltransfers/{itemUuid}', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .internaltransfers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchesBatchUuidInternaltransfersItemUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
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
  const mutationDefaults = getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationOptions<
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

export function getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/banktransfers/{itemUuid}', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.batches>['banktransfers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .banktransfers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchesBatchUuidBanktransfersItemUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.batches>['banktransfers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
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
  const mutationDefaults = getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationOptions<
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

export function getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationKey() {
  return ['v2', '/v2/batches/{batchUuid}/internationaltransfers/{itemUuid}', 'DELETE'] as const
}

export function getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .batches(toValue(params))
        .internationaltransfers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2BatchesBatchUuidInternationaltransfersItemUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.batches>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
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
  const mutationDefaults = getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationOptions<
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

export function getV1BatchesBatchUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
) {
  return ['v1', '/v1/batches/{batchUuid}', toValue(params)] as const
}

export function getV1BatchesBatchUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BatchesBatchUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BatchesBatchUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesBatchUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .batches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1BatchesBatchUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}', 'PUT'] as const
}

export function getPutV1BatchesBatchUuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BatchesBatchUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BatchesBatchUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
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
  const mutationDefaults = getPutV1BatchesBatchUuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BatchesBatchUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchesBatchUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BatchesBatchUuidMutationOptions<TError, TOnMutateResult>(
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

export function getV1BatchesBatchUuidApprovalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
) {
  return ['v1', '/v1/batches/{batchUuid}/approvals', toValue(params)] as const
}

export function getV1BatchesBatchUuidApprovalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.batches>['approvals']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidApprovalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .batches(toValue(params))
        .approvals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BatchesBatchUuidApprovals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.batches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BatchesBatchUuidApprovalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['approvals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesBatchUuidApprovalsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .batches(toValue(params))
          .approvals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2UsersUserIdAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
) {
  return ['v2', '/v2/users/{userId}/address', toValue(params)] as const
}

export function getV2UsersUserIdAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.users>['address']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2UsersUserIdAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .users(toValue(params))
        .address.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2UsersUserIdAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2UsersUserIdAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2UsersUserIdAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .users(toValue(params))
          .address.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ServicesQueryKey() {
  return ['v2', '/v2/services'] as const
}

export function getV2ServicesQueryOptions(options?: Parameters<typeof client.v2.services.get>[0]) {
  return {
    queryKey: getV2ServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Services<
  TData = Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.services.get({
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

export function getPutV2PaymentrequestsPaymentRequestCodeStatusMutationKey() {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/status', 'PUT'] as const
}

export function getPutV2PaymentrequestsPaymentRequestCodeStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2PaymentrequestsPaymentRequestCodeStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .paymentrequests(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2PaymentrequestsPaymentRequestCodeStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.paymentrequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[1]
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
  const mutationDefaults = getPutV2PaymentrequestsPaymentRequestCodeStatusMutationOptions<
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
