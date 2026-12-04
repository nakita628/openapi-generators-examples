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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2AccountsPremiumIdTransactionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts.premium>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/accounts/premium/{id}/transactions/', toValue(params), keyArgs] as const
}

export function getApiV2AccountsPremiumIdTransactionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts.premium>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AccountsPremiumIdTransactionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.accounts
        .premium(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AccountsPremiumIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts.premium>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AccountsPremiumIdTransactionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2AccountsPremiumIdTransactionsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.accounts
          .premium(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AccountsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
) {
  return ['api', '/api/v2/accounts/{id}/', toValue(params)] as const
}

export function getApiV2AccountsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AccountsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AccountsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AccountsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AccountsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AccountsIdBalancesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
) {
  return ['api', '/api/v2/accounts/{id}/balances/', toValue(params)] as const
}

export function getApiV2AccountsIdBalancesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AccountsIdBalancesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .accounts(toValue(params))
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AccountsIdBalancesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AccountsIdBalancesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AccountsIdBalancesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .accounts(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AccountsIdDetailsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
) {
  return ['api', '/api/v2/accounts/{id}/details/', toValue(params)] as const
}

export function getApiV2AccountsIdDetailsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['details']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AccountsIdDetailsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .accounts(toValue(params))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AccountsIdDetailsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AccountsIdDetailsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AccountsIdDetailsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .accounts(toValue(params))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AccountsIdTransactionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/accounts/{id}/transactions/', toValue(params), keyArgs] as const
}

export function getApiV2AccountsIdTransactionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AccountsIdTransactionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .accounts(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AccountsIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AccountsIdTransactionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AccountsIdTransactionsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .accounts(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AgreementsEnduserIndexQueryKey(
  options?: Parameters<typeof client.api.v2.agreements.enduser.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/agreements/enduser/', keyArgs] as const
}

export function getApiV2AgreementsEnduserIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.agreements.enduser.get>[0],
) {
  return {
    queryKey: getApiV2AgreementsEnduserIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.agreements.enduser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AgreementsEnduserIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AgreementsEnduserIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agreements.enduser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AgreementsEnduserIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.agreements.enduser.get({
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

export function getPostApiV2AgreementsEnduserIndexMutationKey() {
  return ['api', '/api/v2/agreements/enduser/', 'POST'] as const
}

export function getPostApiV2AgreementsEnduserIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.agreements.enduser.post>[0]
      options?: Parameters<typeof client.api.v2.agreements.enduser.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AgreementsEnduserIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agreements.enduser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AgreementsEnduserIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.agreements.enduser.post>[0]
            options?: Parameters<typeof client.api.v2.agreements.enduser.post>[1]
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
  const mutationDefaults = getPostApiV2AgreementsEnduserIndexMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AgreementsEnduserIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agreements.enduser>[0]>,
) {
  return ['api', '/api/v2/agreements/enduser/{id}/', toValue(params)] as const
}

export function getApiV2AgreementsEnduserIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agreements.enduser>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AgreementsEnduserIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.agreements
        .enduser(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AgreementsEnduserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agreements.enduser>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AgreementsEnduserIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AgreementsEnduserIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.agreements
          .enduser(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV2AgreementsEnduserIdIndexMutationKey() {
  return ['api', '/api/v2/agreements/enduser/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2AgreementsEnduserIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agreements.enduser>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AgreementsEnduserIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agreements
        .enduser(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AgreementsEnduserIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agreements.enduser>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2AgreementsEnduserIdIndexMutationOptions<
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

export function getPutApiV2AgreementsEnduserIdAcceptIndexMutationKey() {
  return ['api', '/api/v2/agreements/enduser/{id}/accept/', 'PUT'] as const
}

export function getPutApiV2AgreementsEnduserIdAcceptIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agreements.enduser>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgreementsEnduserIdAcceptIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agreements
        .enduser(toValue(params))
        .accept.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgreementsEnduserIdAcceptIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agreements.enduser>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']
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
  const mutationDefaults = getPutApiV2AgreementsEnduserIdAcceptIndexMutationOptions<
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

export function getApiV2InstitutionsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.institutions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/institutions/', keyArgs] as const
}

export function getApiV2InstitutionsIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.institutions.get>[0],
) {
  return {
    queryKey: getApiV2InstitutionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.institutions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2InstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.institutions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2InstitutionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.institutions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2InstitutionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.institutions.get({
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

export function getApiV2InstitutionsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.institutions>[0]>,
) {
  return ['api', '/api/v2/institutions/{id}/', toValue(params)] as const
}

export function getApiV2InstitutionsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.institutions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.institutions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2InstitutionsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .institutions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2InstitutionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.institutions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2InstitutionsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.institutions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2InstitutionsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .institutions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2PaymentsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/payments/', keyArgs] as const
}

export function getApiV2PaymentsIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.payments.get>[0],
) {
  return {
    queryKey: getApiV2PaymentsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PaymentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2PaymentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PaymentsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.payments.get({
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

export function getPostApiV2PaymentsIndexMutationKey() {
  return ['api', '/api/v2/payments/', 'POST'] as const
}

export function getPostApiV2PaymentsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.payments.post>[0]
      options?: Parameters<typeof client.api.v2.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PaymentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PaymentsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.payments.post>[0]
            options?: Parameters<typeof client.api.v2.payments.post>[1]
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
  const mutationDefaults = getPostApiV2PaymentsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PaymentsAccountIndexQueryKey() {
  return ['api', '/api/v2/payments/account/'] as const
}

export function getApiV2PaymentsAccountIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.payments.account.get>[0],
) {
  return {
    queryKey: getApiV2PaymentsAccountIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.payments.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PaymentsAccountIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PaymentsAccountIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PaymentsAccountIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.payments.account.get({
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

export function getApiV2PaymentsCreditorsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.payments.creditors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/payments/creditors/', keyArgs] as const
}

export function getApiV2PaymentsCreditorsIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.payments.creditors.get>[0],
) {
  return {
    queryKey: getApiV2PaymentsCreditorsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.payments.creditors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PaymentsCreditorsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PaymentsCreditorsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.creditors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PaymentsCreditorsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.payments.creditors.get({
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

export function getPostApiV2PaymentsCreditorsIndexMutationKey() {
  return ['api', '/api/v2/payments/creditors/', 'POST'] as const
}

export function getPostApiV2PaymentsCreditorsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.payments.creditors.post>[0]
      options?: Parameters<typeof client.api.v2.payments.creditors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PaymentsCreditorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments.creditors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PaymentsCreditorsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.payments.creditors.post>[0]
            options?: Parameters<typeof client.api.v2.payments.creditors.post>[1]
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
  const mutationDefaults = getPostApiV2PaymentsCreditorsIndexMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PaymentsCreditorsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.creditors>[0]>,
) {
  return ['api', '/api/v2/payments/creditors/{id}/', toValue(params)] as const
}

export function getApiV2PaymentsCreditorsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.creditors>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PaymentsCreditorsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.payments
        .creditors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PaymentsCreditorsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.creditors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PaymentsCreditorsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PaymentsCreditorsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.payments
          .creditors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV2PaymentsCreditorsIdIndexMutationKey() {
  return ['api', '/api/v2/payments/creditors/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2PaymentsCreditorsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.creditors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PaymentsCreditorsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments
        .creditors(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PaymentsCreditorsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.creditors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2PaymentsCreditorsIdIndexMutationOptions<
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

export function getApiV2PaymentsFieldsInstitutionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.fields>[0]>,
) {
  return ['api', '/api/v2/payments/fields/{institution_id}/', toValue(params)] as const
}

export function getApiV2PaymentsFieldsInstitutionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.fields>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.payments.fields>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PaymentsFieldsInstitutionIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.payments
        .fields(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PaymentsFieldsInstitutionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments.fields>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PaymentsFieldsInstitutionIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PaymentsFieldsInstitutionIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.payments
          .fields(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2PaymentsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments>[0]>,
) {
  return ['api', '/api/v2/payments/{id}/', toValue(params)] as const
}

export function getApiV2PaymentsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PaymentsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PaymentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PaymentsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PaymentsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV2PaymentsIdIndexMutationKey() {
  return ['api', '/api/v2/payments/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2PaymentsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PaymentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PaymentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2PaymentsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2RequisitionsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.requisitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/requisitions/', keyArgs] as const
}

export function getApiV2RequisitionsIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.requisitions.get>[0],
) {
  return {
    queryKey: getApiV2RequisitionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.requisitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2RequisitionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2RequisitionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.requisitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2RequisitionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.requisitions.get({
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

export function getPostApiV2RequisitionsIndexMutationKey() {
  return ['api', '/api/v2/requisitions/', 'POST'] as const
}

export function getPostApiV2RequisitionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.requisitions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.requisitions.post>[0]
      options?: Parameters<typeof client.api.v2.requisitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2RequisitionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.requisitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2RequisitionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.requisitions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.requisitions.post>[0]
            options?: Parameters<typeof client.api.v2.requisitions.post>[1]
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
  const mutationDefaults = getPostApiV2RequisitionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RequisitionsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.requisitions>[0]>,
) {
  return ['api', '/api/v2/requisitions/{id}/', toValue(params)] as const
}

export function getApiV2RequisitionsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.requisitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2RequisitionsIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .requisitions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2RequisitionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.requisitions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2RequisitionsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2RequisitionsIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .requisitions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV2RequisitionsIdIndexMutationKey() {
  return ['api', '/api/v2/requisitions/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2RequisitionsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.requisitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2RequisitionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .requisitions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2RequisitionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.requisitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2RequisitionsIdIndexMutationOptions<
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

export function getPostApiV2TokenNewIndexMutationKey() {
  return ['api', '/api/v2/token/new/', 'POST'] as const
}

export function getPostApiV2TokenNewIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.token.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.token.new.post>[0]
      options?: Parameters<typeof client.api.v2.token.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TokenNewIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.token.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TokenNewIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.token.new.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.token.new.post>[0]
            options?: Parameters<typeof client.api.v2.token.new.post>[1]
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
  const mutationDefaults = getPostApiV2TokenNewIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2TokenRefreshIndexMutationKey() {
  return ['api', '/api/v2/token/refresh/', 'POST'] as const
}

export function getPostApiV2TokenRefreshIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.token.refresh.post>[0]
      options?: Parameters<typeof client.api.v2.token.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TokenRefreshIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.token.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TokenRefreshIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.token.refresh.post>[0]
            options?: Parameters<typeof client.api.v2.token.refresh.post>[1]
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
  const mutationDefaults = getPostApiV2TokenRefreshIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
