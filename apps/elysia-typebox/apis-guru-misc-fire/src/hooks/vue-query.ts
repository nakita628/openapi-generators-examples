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

export function getV3Key() {
  return ['v3'] as const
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

export function getV1AccountsIcanTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{ican}/transactions', toValue(params), keyArgs] as const
}

export function getV1AccountsIcanTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsIcanTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsIcanTransactions<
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
          ReturnType<typeof getV1AccountsIcanTransactionsQueryKey>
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
      queryKey: computed(() => getV1AccountsIcanTransactionsQueryKey(params, clientOptions)),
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

export function getV1AccountsIcanTransactionsFilterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{ican}/transactions/filter', toValue(params), keyArgs] as const
}

export function getV1AccountsIcanTransactionsFilterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsIcanTransactionsFilterQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .transactions.filter.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsIcanTransactionsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsIcanTransactionsFilterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsIcanTransactionsFilterQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .transactions.filter.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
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

export function getPostV1CardsCardIdBlockMutationKey() {
  return ['v1', '/v1/cards/{cardId}/block', 'POST'] as const
}

export function getPostV1CardsCardIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(toValue(params)).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardIdBlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CardsCardIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards/{cardId}/transactions', toValue(params), keyArgs] as const
}

export function getV1CardsCardIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.cards>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CardsCardIdTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .cards(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CardsCardIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CardsCardIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CardsCardIdTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .cards(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1CardsCardIdUnblockMutationKey() {
  return ['v1', '/v1/cards/{cardId}/unblock', 'POST'] as const
}

export function getPostV1CardsCardIdUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardIdUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(toValue(params)).unblock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[1]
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
  const mutationDefaults = getPostV1CardsCardIdUnblockMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1MandatesMandateUuidMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}', 'POST'] as const
}

export function getPostV1MandatesMandateUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.mandates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MandatesMandateUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[1]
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
  const mutationDefaults = getPostV1MandatesMandateUuidMutationOptions<TError, TOnMutateResult>(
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

export function getV1PayeesQueryKey() {
  return ['v1', '/v1/payees'] as const
}

export function getV1PayeesQueryOptions(options?: Parameters<typeof client.v1.payees.get>[0]) {
  return {
    queryKey: getV1PayeesQueryKey(),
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
      queryKey: getV1PayeesQueryKey(),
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

export function getV1PaymentsPaymentUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
) {
  return ['v1', '/v1/payments/{paymentUuid}', toValue(params)] as const
}

export function getV1PaymentsPaymentUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PaymentsPaymentUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentsPaymentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentsPaymentUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PaymentsPaymentUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UserUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.user>[0]>,
) {
  return ['v1', '/v1/user/{userId}', toValue(params)] as const
}

export function getV1UserUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.user>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UserUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UserUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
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
