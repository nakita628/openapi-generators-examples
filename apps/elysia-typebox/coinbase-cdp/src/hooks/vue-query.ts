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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2AccountsQueryKey(options?: Parameters<typeof client.v2.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/accounts', keyArgs] as const
}

export function getV2AccountsQueryOptions(options?: Parameters<typeof client.v2.accounts.get>[0]) {
  return {
    queryKey: getV2AccountsQueryKey(options),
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
      queryKey: getV2AccountsQueryKey(clientOptions),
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

export function getPostV2AccountsMutationKey() {
  return ['v2', '/v2/accounts', 'POST'] as const
}

export function getPostV2AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.accounts.post>[0]
      options?: Parameters<typeof client.v2.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.accounts.post>[0]
            options?: Parameters<typeof client.v2.accounts.post>[1]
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
  const mutationDefaults = getPostV2AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
) {
  return ['v2', '/v2/accounts/{accountId}', toValue(params)] as const
}

export function getV2AccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AccountsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountsAccountId<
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
          ReturnType<typeof getV2AccountsAccountIdQueryKey>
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
      queryKey: computed(() => getV2AccountsAccountIdQueryKey(params)),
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

export function getV2AccountsAccountIdPolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
) {
  return ['v2', '/v2/accounts/{accountId}/policy', toValue(params)] as const
}

export function getV2AccountsAccountIdPolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AccountsAccountIdPolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .accounts(toValue(params))
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountsAccountIdPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountsAccountIdPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AccountsAccountIdPolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .accounts(toValue(params))
          .policy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2AccountsAccountIdPolicyMutationKey() {
  return ['v2', '/v2/accounts/{accountId}/policy', 'PUT'] as const
}

export function getPutV2AccountsAccountIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsAccountIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts(toValue(params)).policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[1]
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
  const mutationDefaults = getPutV2AccountsAccountIdPolicyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2AccountsAccountIdPolicyMutationKey() {
  return ['v2', '/v2/accounts/{accountId}/policy', 'DELETE'] as const
}

export function getDeleteV2AccountsAccountIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AccountsAccountIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts(toValue(params)).policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[1]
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
  const mutationDefaults = getDeleteV2AccountsAccountIdPolicyMutationOptions<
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

export function getV2AccountsAccountIdBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/accounts/{accountId}/balances', toValue(params), keyArgs] as const
}

export function getV2AccountsAccountIdBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AccountsAccountIdBalancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .accounts(toValue(params))
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountsAccountIdBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AccountsAccountIdBalancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .accounts(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AccountsAccountIdBalancesAssetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0]>,
) {
  return [
    'v2',
    '/v2/accounts/{accountId}/balances/{asset}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AccountsAccountIdBalancesAssetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AccountsAccountIdBalancesAssetQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .accounts(toValue(params))
        .balances(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountsAccountIdBalancesAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountsAccountIdBalancesAssetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AccountsAccountIdBalancesAssetQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .accounts(toValue(params))
          .balances(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersQueryKey(options?: Parameters<typeof client.v2.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers', keyArgs] as const
}

export function getV2CustomersQueryOptions(
  options?: Parameters<typeof client.v2.customers.get>[0],
) {
  return {
    queryKey: getV2CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers.get({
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

export function getPostV2CustomersMutationKey() {
  return ['v2', '/v2/customers', 'POST'] as const
}

export function getPostV2CustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.customers.post>[0]
      options?: Parameters<typeof client.v2.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.customers.post>[0]
            options?: Parameters<typeof client.v2.customers.post>[1]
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
  const mutationDefaults = getPostV2CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomersRequirementsQueryKey(
  options: Parameters<typeof client.v2.customers.requirements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/requirements', keyArgs] as const
}

export function getV2CustomersRequirementsQueryOptions(
  options: Parameters<typeof client.v2.customers.requirements.get>[0],
) {
  return {
    queryKey: getV2CustomersRequirementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers.requirements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersRequirements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.requirements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersRequirementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.customers.requirements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomersRequirementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers.requirements.get({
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

export function getV2CustomersCustomerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
) {
  return ['v2', '/v2/customers/{customerId}', toValue(params)] as const
}

export function getV2CustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersCustomerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CustomersCustomerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}', 'PUT'] as const
}

export function getPutV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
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
  const mutationDefaults = getPutV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2DepositDestinationsQueryKey(
  options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deposit-destinations', keyArgs] as const
}

export function getV2DepositDestinationsQueryOptions(
  options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0],
) {
  return {
    queryKey: getV2DepositDestinationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['deposit-destinations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2DepositDestinations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DepositDestinationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DepositDestinationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['deposit-destinations'].get({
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

export function getPostV2DepositDestinationsMutationKey() {
  return ['v2', '/v2/deposit-destinations', 'POST'] as const
}

export function getPostV2DepositDestinationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['deposit-destinations']['post']>[0]
      options?: Parameters<(typeof client.v2)['deposit-destinations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DepositDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['deposit-destinations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DepositDestinations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['deposit-destinations']['post']>[0]
            options?: Parameters<(typeof client.v2)['deposit-destinations']['post']>[1]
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
  const mutationDefaults = getPostV2DepositDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DepositDestinationsDepositDestinationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['deposit-destinations']>[0]>,
) {
  return ['v2', '/v2/deposit-destinations/{depositDestinationId}', toValue(params)] as const
}

export function getV2DepositDestinationsDepositDestinationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['deposit-destinations']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DepositDestinationsDepositDestinationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['deposit-destinations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2DepositDestinationsDepositDestinationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['deposit-destinations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DepositDestinationsDepositDestinationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DepositDestinationsDepositDestinationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['deposit-destinations'](toValue(params)).get({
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

export function getV2TransfersQueryKey(options?: Parameters<typeof client.v2.transfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/transfers', keyArgs] as const
}

export function getV2TransfersQueryOptions(
  options?: Parameters<typeof client.v2.transfers.get>[0],
) {
  return {
    queryKey: getV2TransfersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Transfers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TransfersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.transfers.get({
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

export function getPostV2TransfersMutationKey() {
  return ['v2', '/v2/transfers', 'POST'] as const
}

export function getPostV2TransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.transfers.post>[0]
      options?: Parameters<typeof client.v2.transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Transfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.transfers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.transfers.post>[0]
            options?: Parameters<typeof client.v2.transfers.post>[1]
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
  const mutationDefaults = getPostV2TransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TransfersTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.transfers>[0]>,
) {
  return ['v2', '/v2/transfers/{transferId}', toValue(params)] as const
}

export function getV2TransfersTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.transfers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.transfers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TransfersTransferIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .transfers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TransfersTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.transfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TransfersTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TransfersTransferIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .transfers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2TransfersTransferIdExecuteMutationKey() {
  return ['v2', '/v2/transfers/{transferId}/execute', 'POST'] as const
}

export function getPostV2TransfersTransferIdExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.transfers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TransfersTransferIdExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.transfers(toValue(params)).execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TransfersTransferIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.transfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[1]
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
  const mutationDefaults = getPostV2TransfersTransferIdExecuteMutationOptions<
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

export function getPostV2TransfersTransferIdTravelRuleMutationKey() {
  return ['v2', '/v2/transfers/{transferId}/travel-rule', 'POST'] as const
}

export function getPostV2TransfersTransferIdTravelRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.transfers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TransfersTransferIdTravelRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .transfers(toValue(params))
        ['travel-rule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TransfersTransferIdTravelRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.transfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[1]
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
  const mutationDefaults = getPostV2TransfersTransferIdTravelRuleMutationOptions<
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

export function getV2PaymentSessionsQueryKey(
  options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions', keyArgs] as const
}

export function getV2PaymentSessionsQueryOptions(
  options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0],
) {
  return {
    queryKey: getV2PaymentSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PaymentSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'].get({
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

export function getPostV2PaymentSessionsMutationKey() {
  return ['v2', '/v2/payment-sessions', 'POST'] as const
}

export function getPostV2PaymentSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['payment-sessions']['post']>[0]
      options?: Parameters<(typeof client.v2)['payment-sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['payment-sessions']['post']>[0]
            options?: Parameters<(typeof client.v2)['payment-sessions']['post']>[1]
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
  const mutationDefaults = getPostV2PaymentSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
) {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}', toValue(params)] as const
}

export function getV2PaymentSessionsPaymentSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentSessionsPaymentSessionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentSessionsPaymentSessionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params)).get({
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

export function getPostV2PaymentSessionsPaymentSessionIdCancelMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/cancel', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdCancelMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet/options',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['options']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](
        toValue(params),
      ).authorizations.wallet.options.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['payment-sessions']
                >['authorizations']['wallet']['options']['get']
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
                  (typeof client.v2)['payment-sessions']
                >['authorizations']['wallet']['options']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.v2)['payment-sessions']
      >['authorizations']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](
          toValue(params),
        ).authorizations.wallet.options.get({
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

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](
        toValue(params),
      ).authorizations.wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['payment-sessions']
                >['authorizations']['wallet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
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
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationOptions<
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

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/x402', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](
        toValue(params),
      ).authorizations.x402.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsX402<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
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
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationOptions<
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

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/coinbase', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](
        toValue(params),
      ).authorizations.coinbase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['payment-sessions']
                >['authorizations']['coinbase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['coinbase']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['coinbase']['post']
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
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationOptions<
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

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/mandate', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](
        toValue(params),
      ).authorizations.mandate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsMandate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['payment-sessions']
                >['authorizations']['mandate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['mandate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['mandate']['post']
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
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/authorizations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](
        toValue(params),
      ).authorizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdAuthorizations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](
          toValue(params),
        ).authorizations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0]
  >,
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/authorizations/{authorizationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params))
        .authorizations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']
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
                  ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params))
          .authorizations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdCapturesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/captures',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdCapturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentSessionsPaymentSessionIdCapturesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).captures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdCaptures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdCapturesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params)).captures.get({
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

export function getPostV2PaymentSessionsPaymentSessionIdCapturesMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/captures', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdCapturesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdCapturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).captures.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdCaptures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdCapturesMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0]
  >,
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/captures/{captureId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params))
        .captures(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdCapturesCaptureId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params))
          .captures(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdVoidsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids', toValue(params), keyArgs] as const
}

export function getV2PaymentSessionsPaymentSessionIdVoidsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentSessionsPaymentSessionIdVoidsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).voids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdVoids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdVoidsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params)).voids.get({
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

export function getPostV2PaymentSessionsPaymentSessionIdVoidsMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdVoidsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdVoidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).voids.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdVoids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdVoidsMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0]
  >,
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/voids/{voidId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params))
        .voids(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdVoidsVoidId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params))
          .voids(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdRefundsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/refunds',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdRefundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentSessionsPaymentSessionIdRefundsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).refunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdRefundsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params)).refunds.get({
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

export function getPostV2PaymentSessionsPaymentSessionIdRefundsMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/refunds', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params)).refunds.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdRefundsMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0]
  >,
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/refunds/{refundId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-sessions'](toValue(params))
        .refunds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentSessionsPaymentSessionIdRefundsRefundId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-sessions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-sessions'](toValue(params))
          .refunds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2MandatesQueryKey(options?: Parameters<typeof client.v2.mandates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates', keyArgs] as const
}

export function getV2MandatesQueryOptions(options?: Parameters<typeof client.v2.mandates.get>[0]) {
  return {
    queryKey: getV2MandatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.mandates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Mandates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
          ReturnType<typeof getV2MandatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.mandates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2MandatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.mandates.get({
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

export function getPostV2MandatesMutationKey() {
  return ['v2', '/v2/mandates', 'POST'] as const
}

export function getPostV2MandatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.mandates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.mandates.post>[0]
      options?: Parameters<typeof client.v2.mandates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.mandates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Mandates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.mandates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.mandates.post>[0]
            options?: Parameters<typeof client.v2.mandates.post>[1]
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
  const mutationDefaults = getPostV2MandatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2MandatesMandateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
) {
  return ['v2', '/v2/mandates/{mandateId}', toValue(params)] as const
}

export function getV2MandatesMandateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.mandates>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2MandatesMandateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MandatesMandateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MandatesMandateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2MandatesMandateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .mandates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2MandatesMandateIdCancelMutationKey() {
  return ['v2', '/v2/mandates/{mandateId}/cancel', 'POST'] as const
}

export function getPostV2MandatesMandateIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMandateIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.mandates(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2MandatesMandateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[1]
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
  const mutationDefaults = getPostV2MandatesMandateIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getV2MandatesMandateIdRevocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/revocations', toValue(params), keyArgs] as const
}

export function getV2MandatesMandateIdRevocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2MandatesMandateIdRevocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .revocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MandatesMandateIdRevocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MandatesMandateIdRevocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2MandatesMandateIdRevocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .mandates(toValue(params))
          .revocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2MandatesMandateIdRevocationsRevocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0]>,
) {
  return [
    'v2',
    '/v2/mandates/{mandateId}/revocations/{revocationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2MandatesMandateIdRevocationsRevocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2MandatesMandateIdRevocationsRevocationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .revocations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MandatesMandateIdRevocationsRevocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MandatesMandateIdRevocationsRevocationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2MandatesMandateIdRevocationsRevocationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .mandates(toValue(params))
          .revocations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2MandatesMandateIdRevocationsWalletMutationKey() {
  return ['v2', '/v2/mandates/{mandateId}/revocations/wallet', 'POST'] as const
}

export function getPostV2MandatesMandateIdRevocationsWalletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMandateIdRevocationsWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .revocations.wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2MandatesMandateIdRevocationsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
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
  const mutationDefaults = getPostV2MandatesMandateIdRevocationsWalletMutationOptions<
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

export function getV2MandatesMandateIdRevocationsWalletOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
) {
  return ['v2', '/v2/mandates/{mandateId}/revocations/wallet/options', toValue(params)] as const
}

export function getV2MandatesMandateIdRevocationsWalletOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2MandatesMandateIdRevocationsWalletOptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .revocations.wallet.options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MandatesMandateIdRevocationsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MandatesMandateIdRevocationsWalletOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2MandatesMandateIdRevocationsWalletOptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .mandates(toValue(params))
          .revocations.wallet.options.get({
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

export function getV2MandatesMandateIdApprovalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/approvals', toValue(params), keyArgs] as const
}

export function getV2MandatesMandateIdApprovalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2MandatesMandateIdApprovalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .approvals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MandatesMandateIdApprovals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MandatesMandateIdApprovalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2MandatesMandateIdApprovalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .mandates(toValue(params))
          .approvals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2MandatesMandateIdApprovalsApprovalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0]>,
) {
  return [
    'v2',
    '/v2/mandates/{mandateId}/approvals/{approvalId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2MandatesMandateIdApprovalsApprovalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2MandatesMandateIdApprovalsApprovalIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .approvals(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MandatesMandateIdApprovalsApprovalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MandatesMandateIdApprovalsApprovalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2MandatesMandateIdApprovalsApprovalIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .mandates(toValue(params))
          .approvals(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2MandatesMandateIdApprovalsWalletMutationKey() {
  return ['v2', '/v2/mandates/{mandateId}/approvals/wallet', 'POST'] as const
}

export function getPostV2MandatesMandateIdApprovalsWalletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMandateIdApprovalsWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .approvals.wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2MandatesMandateIdApprovalsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']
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
  const mutationDefaults = getPostV2MandatesMandateIdApprovalsWalletMutationOptions<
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

export function getV2MandatesMandateIdApprovalsWalletOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options: Parameters<
    ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/mandates/{mandateId}/approvals/wallet/options',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2MandatesMandateIdApprovalsWalletOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options: Parameters<
    ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2MandatesMandateIdApprovalsWalletOptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .mandates(toValue(params))
        .approvals.wallet.options.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MandatesMandateIdApprovalsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.mandates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MandatesMandateIdApprovalsWalletOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2MandatesMandateIdApprovalsWalletOptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .mandates(toValue(params))
          .approvals.wallet.options.get({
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

export function getPostV2AcceptanceTopUpLinksMutationKey() {
  return ['v2', '/v2/acceptance/top-up-links', 'POST'] as const
}

export function getPostV2AcceptanceTopUpLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[0]
      options?: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AcceptanceTopUpLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.acceptance['top-up-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AcceptanceTopUpLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[0]
            options?: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[1]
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
  const mutationDefaults = getPostV2AcceptanceTopUpLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DisbursementsQueryKey(
  options?: Parameters<typeof client.v2.disbursements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disbursements', keyArgs] as const
}

export function getV2DisbursementsQueryOptions(
  options?: Parameters<typeof client.v2.disbursements.get>[0],
) {
  return {
    queryKey: getV2DisbursementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.disbursements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Disbursements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
          ReturnType<typeof getV2DisbursementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disbursements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DisbursementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.disbursements.get({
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

export function getPostV2DisbursementsMutationKey() {
  return ['v2', '/v2/disbursements', 'POST'] as const
}

export function getPostV2DisbursementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.disbursements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.disbursements.post>[0]
      options?: Parameters<typeof client.v2.disbursements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DisbursementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.disbursements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Disbursements<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.disbursements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.disbursements.post>[0]
            options?: Parameters<typeof client.v2.disbursements.post>[1]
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
  const mutationDefaults = getPostV2DisbursementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DisbursementsDisbursementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disbursements>[0]>,
) {
  return ['v2', '/v2/disbursements/{disbursementId}', toValue(params)] as const
}

export function getV2DisbursementsDisbursementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disbursements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disbursements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DisbursementsDisbursementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disbursements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DisbursementsDisbursementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disbursements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisbursementsDisbursementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disbursements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DisbursementsDisbursementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disbursements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EndUsersQueryKey(
  options?: Parameters<(typeof client.v2)['end-users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/end-users', keyArgs] as const
}

export function getV2EndUsersQueryOptions(
  options?: Parameters<(typeof client.v2)['end-users']['get']>[0],
) {
  return {
    queryKey: getV2EndUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['end-users'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EndUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EndUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['end-users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EndUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['end-users'].get({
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

export function getPostV2EndUsersMutationKey() {
  return ['v2', '/v2/end-users', 'POST'] as const
}

export function getPostV2EndUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['end-users']['post']>[0]
      options: Parameters<(typeof client.v2)['end-users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['end-users']['post']>[0]
            options: Parameters<(typeof client.v2)['end-users']['post']>[1]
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
  const mutationDefaults = getPostV2EndUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EndUsersAuthValidateTokenMutationKey() {
  return ['v2', '/v2/end-users/auth/validate-token', 'POST'] as const
}

export function getPostV2EndUsersAuthValidateTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[0]
      options?: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersAuthValidateTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'].auth['validate-token'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersAuthValidateToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[0]
            options?: Parameters<
              (typeof client.v2)['end-users']['auth']['validate-token']['post']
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
  const mutationDefaults = getPostV2EndUsersAuthValidateTokenMutationOptions<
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

export function getV2EndUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>,
) {
  return ['v2', '/v2/end-users/{userId}', toValue(params)] as const
}

export function getV2EndUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['end-users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EndUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['end-users'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EndUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EndUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['end-users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EndUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['end-users'](toValue(params)).get({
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

export function getV2EndUsersLookupQueryKey(
  options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/end-users/lookup', keyArgs] as const
}

export function getV2EndUsersLookupQueryOptions(
  options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0],
) {
  return {
    queryKey: getV2EndUsersLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['end-users'].lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EndUsersLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EndUsersLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EndUsersLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['end-users'].lookup.get({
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

export function getPostV2EndUsersUserIdEvmMutationKey() {
  return ['v2', '/v2/end-users/{userId}/evm', 'POST'] as const
}

export function getPostV2EndUsersUserIdEvmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersUserIdEvmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'](toValue(params)).evm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersUserIdEvm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[1]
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
  const mutationDefaults = getPostV2EndUsersUserIdEvmMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EndUsersUserIdEvmSmartAccountMutationKey() {
  return ['v2', '/v2/end-users/{userId}/evm-smart-account', 'POST'] as const
}

export function getPostV2EndUsersUserIdEvmSmartAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>[0]
      options: Parameters<
        ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersUserIdEvmSmartAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'](toValue(params))[
        'evm-smart-account'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersUserIdEvmSmartAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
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
  const mutationDefaults = getPostV2EndUsersUserIdEvmSmartAccountMutationOptions<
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

export function getPostV2EndUsersUserIdSolanaMutationKey() {
  return ['v2', '/v2/end-users/{userId}/solana', 'POST'] as const
}

export function getPostV2EndUsersUserIdSolanaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersUserIdSolanaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'](toValue(params)).solana.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersUserIdSolana<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[1]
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
  const mutationDefaults = getPostV2EndUsersUserIdSolanaMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EndUsersImportMutationKey() {
  return ['v2', '/v2/end-users/import', 'POST'] as const
}

export function getPostV2EndUsersImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['end-users']['import']['post']>[0]
      options: Parameters<(typeof client.v2)['end-users']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'].import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['end-users']['import']['post']>[0]
            options: Parameters<(typeof client.v2)['end-users']['import']['post']>[1]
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
  const mutationDefaults = getPostV2EndUsersImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmbeddedWalletApiEvmBorrowProductsQueryKey(
  options?: Parameters<
    (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/embedded-wallet-api/evm/borrow-products', keyArgs] as const
}

export function getV2EmbeddedWalletApiEvmBorrowProductsQueryOptions(
  options?: Parameters<
    (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
  >[0],
) {
  return {
    queryKey: getV2EmbeddedWalletApiEvmBorrowProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['embedded-wallet-api'].evm['borrow-products'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EmbeddedWalletApiEvmBorrowProducts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EmbeddedWalletApiEvmBorrowProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['embedded-wallet-api'].evm['borrow-products'].get({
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

export function getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/evm/borrow-products/{borrowProductId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['embedded-wallet-api'].evm['borrow-products'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']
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
                  (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['embedded-wallet-api'].evm['borrow-products'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/transaction', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm.sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['sign']['transaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['transaction']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/send/transaction', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['send']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm.send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['send']['transaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['send']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['send']['transaction']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/send/{asset}',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>['send']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['send']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm(toValue(params2))
        .send(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>['send']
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
                    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                  >['send']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['send']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['send']
              >['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
    >['lend']['positions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/positions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
    >['lend']['positions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm(toValue(params2))
        .lend.positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['lend']['positions']['get']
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
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['lend']['positions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
      >['lend']['positions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](toValue(params))
          .evm(toValue(params2))
          .lend.positions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/deposit',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['deposit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm(toValue(params2))
        .lend.deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['lend']['deposit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['deposit']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/withdraw',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['withdraw']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm(toValue(params2))
        .lend.withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['lend']['withdraw']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['withdraw']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/message', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['message']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm.sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['sign']['message']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['message']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['message']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/typed-data', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['typed-data']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm.sign['typed-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['sign']['typed-data']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['typed-data']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['typed-data']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/delegation',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .delegation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['delegation']['get']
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
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['delegation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](toValue(params))
          .delegation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation', 'DELETE'] as const
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .delegation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['delegation']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['delete']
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
  const mutationDefaults = getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation/revoke', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['delegation']['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .delegation.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['delegation']['revoke']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['revoke']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
    >['delegation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
    >['delegation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .address(toValue(params2))
        .delegation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
                >['delegation']['get']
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
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
                >['delegation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
      >['delegation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](toValue(params))
          .address(toValue(params2))
          .delegation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .address(toValue(params2))
        .delegation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
                >['delegation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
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

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    'DELETE',
  ] as const
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .address(toValue(params2))
        .delegation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
                >['delegation']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['delete']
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
    getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation/revoke',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .address(toValue(params2))
        .delegation.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
                >['delegation']['revoke']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['revoke']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/eip7702/delegation',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['eip7702']['delegation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm.eip7702.delegation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['eip7702']['delegation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['eip7702']['delegation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['eip7702']['delegation']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/user-operations/{userOpHash}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        ['user-operations'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      (typeof client.v2)['embedded-wallet-api']['end-users']
                    >['evm']['smart-accounts']
                  >['user-operations']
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
                    ReturnType<
                      (typeof client.v2)['embedded-wallet-api']['end-users']
                    >['evm']['smart-accounts']
                  >['user-operations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['user-operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](toValue(params))
          .evm['smart-accounts'](toValue(params2))
          ['user-operations'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/send',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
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
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['send']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['send']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['borrow-positions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['borrow-positions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        ['borrow-positions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['borrow-positions']['get']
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
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['borrow-positions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['borrow-positions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['embedded-wallet-api']
          ['end-users'](toValue(params))
          .evm['smart-accounts'](toValue(params2))
          ['borrow-positions'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        ['borrow-positions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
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
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['borrow-positions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/adjust',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['adjust']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        ['borrow-positions'].adjust.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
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
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['borrow-positions']['adjust']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['adjust']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['adjust']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/close',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['close']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        ['borrow-positions'].close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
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
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['borrow-positions']['close']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['close']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['close']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/deposit',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['deposit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        .lend.deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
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
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['lend']['deposit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['deposit']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/withdraw',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['withdraw']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .evm['smart-accounts'](toValue(params2))
        .lend.withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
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
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['lend']['withdraw']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['withdraw']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/message', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['message']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .solana.sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['solana']['sign']['message']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['message']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['message']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/transaction',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .solana.sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['solana']['sign']['transaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['transaction']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/x402-payment',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['x402-payment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .solana.sign['x402-payment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['solana']['sign']['x402-payment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['x402-payment']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['x402-payment']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/send/transaction',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['send']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .solana.send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['solana']['send']['transaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['send']['transaction']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['send']['transaction']['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/{address}/send/{asset}',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
      >['send']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
            >['send']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](toValue(params))
        .solana(toValue(params2))
        .send(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
      >['send']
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
                    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
                  >['send']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
                >['send']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
                >['send']
              >['post']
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
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationOptions<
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

export function getV2EvmAccountsQueryKey(
  options?: Parameters<typeof client.v2.evm.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/accounts', keyArgs] as const
}

export function getV2EvmAccountsQueryOptions(
  options?: Parameters<typeof client.v2.evm.accounts.get>[0],
) {
  return {
    queryKey: getV2EvmAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getV2EvmAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.evm.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EvmAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm.accounts.get({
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

export function getPostV2EvmAccountsMutationKey() {
  return ['v2', '/v2/evm/accounts', 'POST'] as const
}

export function getPostV2EvmAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.accounts.post>[0]
      options: Parameters<typeof client.v2.evm.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.evm.accounts.post>[0]
            options: Parameters<typeof client.v2.evm.accounts.post>[1]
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
  const mutationDefaults = getPostV2EvmAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EvmAccountsAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
) {
  return ['v2', '/v2/evm/accounts/{address}', toValue(params)] as const
}

export function getV2EvmAccountsAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EvmAccountsAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmAccountsAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EvmAccountsAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2EvmAccountsAddressMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}', 'PUT'] as const
}

export function getPutV2EvmAccountsAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EvmAccountsAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EvmAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[1]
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
  const mutationDefaults = getPutV2EvmAccountsAddressMutationOptions<TError, TOnMutateResult>(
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

export function getV2EvmAccountsByNameNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.accounts)['by-name']>[0]>,
) {
  return ['v2', '/v2/evm/accounts/by-name/{name}', toValue(params)] as const
}

export function getV2EvmAccountsByNameNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.accounts)['by-name']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EvmAccountsByNameNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm.accounts['by-name'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.accounts)['by-name']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmAccountsByNameNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EvmAccountsByNameNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm.accounts['by-name'](toValue(params)).get({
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

export function getPostV2EvmAccountsAddressSendTransactionMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/send/transaction', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSendTransactionMutationOptions<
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

export function getPostV2EvmAccountsAddressSignTransactionMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/transaction', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSignTransactionMutationOptions<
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

export function getPostV2EvmAccountsAddressSignMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(toValue(params)).sign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[1]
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
  const mutationDefaults = getPostV2EvmAccountsAddressSignMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EvmAccountsAddressSignMessageMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/message', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSignMessageMutationOptions<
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

export function getPostV2EvmAccountsAddressSignTypedDataMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/typed-data', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignTypedDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignTypedDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .sign['typed-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSignTypedData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSignTypedDataMutationOptions<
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

export function getPostV2EvmAccountsAddressEip7702DelegationMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/eip7702/delegation', 'POST'] as const
}

export function getPostV2EvmAccountsAddressEip7702DelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressEip7702DelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .eip7702.delegation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressEip7702Delegation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressEip7702DelegationMutationOptions<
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

export function getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0]>,
) {
  return [
    'v2',
    '/v2/evm/eip7702/delegation-operations/{delegationOperationId}',
    toValue(params),
  ] as const
}

export function getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm.eip7702['delegation-operations'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmEip7702DelegationOperationsDelegationOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm.eip7702['delegation-operations'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EvmSmartAccountsQueryKey(
  options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/smart-accounts', keyArgs] as const
}

export function getV2EvmSmartAccountsQueryOptions(
  options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0],
) {
  return {
    queryKey: getV2EvmSmartAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm['smart-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmSmartAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmSmartAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EvmSmartAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm['smart-accounts'].get({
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

export function getPostV2EvmSmartAccountsMutationKey() {
  return ['v2', '/v2/evm/smart-accounts', 'POST'] as const
}

export function getPostV2EvmSmartAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[0]
      options?: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[0]
            options?: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[1]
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
  const mutationDefaults = getPostV2EvmSmartAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EvmSmartAccountsByNameNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0]>,
) {
  return ['v2', '/v2/evm/smart-accounts/by-name/{name}', toValue(params)] as const
}

export function getV2EvmSmartAccountsByNameNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EvmSmartAccountsByNameNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm['smart-accounts']
        ['by-name'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmSmartAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmSmartAccountsByNameNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EvmSmartAccountsByNameNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm['smart-accounts']
          ['by-name'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EvmAccountsImportMutationKey() {
  return ['v2', '/v2/evm/accounts/import', 'POST'] as const
}

export function getPostV2EvmAccountsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.accounts.import.post>[0]
      options: Parameters<typeof client.v2.evm.accounts.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.evm.accounts.import.post>[0]
            options: Parameters<typeof client.v2.evm.accounts.import.post>[1]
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
  const mutationDefaults = getPostV2EvmAccountsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EvmAccountsAddressExportMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/export', 'POST'] as const
}

export function getPostV2EvmAccountsAddressExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[1]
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
  const mutationDefaults = getPostV2EvmAccountsAddressExportMutationOptions<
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

export function getPostV2EvmAccountsExportByNameNameMutationKey() {
  return ['v2', '/v2/evm/accounts/export/by-name/{name}', 'POST'] as const
}

export function getPostV2EvmAccountsExportByNameNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.accounts.export)['by-name']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsExportByNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts.export['by-name'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsExportByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm.accounts.export)['by-name']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']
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
  const mutationDefaults = getPostV2EvmAccountsExportByNameNameMutationOptions<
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

export function getV2EvmSmartAccountsAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
) {
  return ['v2', '/v2/evm/smart-accounts/{address}', toValue(params)] as const
}

export function getV2EvmSmartAccountsAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EvmSmartAccountsAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmSmartAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmSmartAccountsAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EvmSmartAccountsAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm['smart-accounts'](toValue(params)).get({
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

export function getPutV2EvmSmartAccountsAddressMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}', 'PUT'] as const
}

export function getPutV2EvmSmartAccountsAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EvmSmartAccountsAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EvmSmartAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[1]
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
  const mutationDefaults = getPutV2EvmSmartAccountsAddressMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EvmSmartAccountsAddressUserOperationsMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/user-operations', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressUserOperationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressUserOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))[
        'user-operations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressUserOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressUserOperationsMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationKey() {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/prepare-and-send',
    'POST',
  ] as const
}

export function getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['user-operations']['prepare-and-send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))[
        'user-operations'
      ]['prepare-and-send'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressUserOperationsPrepareAndSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2.evm)['smart-accounts']
                >['user-operations']['prepare-and-send']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['user-operations']['prepare-and-send']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['user-operations']['prepare-and-send']['post']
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
    getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationOptions<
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

export function getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0]
  >,
) {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))
        ['user-operations'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmSmartAccountsAddressUserOperationsUserOpHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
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
                  ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))
          ['user-operations'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationKey() {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}/send',
    'POST',
  ] as const
}

export function getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
          >['send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))
        ['user-operations'](toValue(params2))
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressUserOperationsUserOpHashSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
                >['send']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
              >['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
              >['send']['post']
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
    getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressSpendPermissionsMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressSpendPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))[
        'spend-permissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressSpendPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressSpendPermissionsMutationOptions<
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

export function getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/spend-permissions/list',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2EvmSmartAccountsAddressSpendPermissionsListQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))[
        'spend-permissions'
      ].list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmSmartAccountsAddressSpendPermissionsList<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2.evm)['smart-accounts']
                >['spend-permissions']['list']['get']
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
                  (typeof client.v2.evm)['smart-accounts']
                >['spend-permissions']['list']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))[
          'spend-permissions'
        ].list.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions/revoke', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['spend-permissions']['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params))[
        'spend-permissions'
      ].revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressSpendPermissionsRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2.evm)['smart-accounts']
                >['spend-permissions']['revoke']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['spend-permissions']['revoke']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['spend-permissions']['revoke']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationOptions<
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

export function getV2LendVaultsQueryKey(options?: Parameters<typeof client.v2.lend.vaults.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/lend/vaults', keyArgs] as const
}

export function getV2LendVaultsQueryOptions(
  options?: Parameters<typeof client.v2.lend.vaults.get>[0],
) {
  return {
    queryKey: getV2LendVaultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.lend.vaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2LendVaults<
  TData = Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
          ReturnType<typeof getV2LendVaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.lend.vaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LendVaultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.lend.vaults.get({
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

export function getV2LendVaultsVaultIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.lend.vaults>[0]>,
) {
  return ['v2', '/v2/lend/vaults/{vaultId}', toValue(params)] as const
}

export function getV2LendVaultsVaultIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.lend.vaults>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.lend.vaults>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LendVaultsVaultIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.lend
        .vaults(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2LendVaultsVaultId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.lend.vaults>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LendVaultsVaultIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.lend.vaults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2LendVaultsVaultIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.lend
          .vaults(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LendPositionsQueryKey(
  options: Parameters<typeof client.v2.lend.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/lend/positions', keyArgs] as const
}

export function getV2LendPositionsQueryOptions(
  options: Parameters<typeof client.v2.lend.positions.get>[0],
) {
  return {
    queryKey: getV2LendPositionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.lend.positions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2LendPositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.lend.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.positions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.lend.positions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.lend.positions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LendPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.lend.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LendPositionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.lend.positions.get({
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

export function getPostV2EvmAccountsAddressLendRedeemFeesMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/redeem-fees', 'POST'] as const
}

export function getPostV2EvmAccountsAddressLendRedeemFeesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressLendRedeemFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .lend['redeem-fees'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressLendRedeemFees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressLendRedeemFeesMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/redeem-fees', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](toValue(params)).lend[
        'redeem-fees'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressLendRedeemFees<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationOptions<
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

export function getPostV2EvmAccountsAddressLendDepositMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/deposit', 'POST'] as const
}

export function getPostV2EvmAccountsAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .lend.deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressLendDepositMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressLendDepositMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/deposit', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](
        toValue(params),
      ).lend.deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressLendDepositMutationOptions<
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

export function getPostV2EvmAccountsAddressLendWithdrawMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/withdraw', 'POST'] as const
}

export function getPostV2EvmAccountsAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(toValue(params))
        .lend.withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.evm.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressLendWithdrawMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressLendWithdrawMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/withdraw', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](
        toValue(params),
      ).lend.withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['smart-accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressLendWithdrawMutationOptions<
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

export function getV2EvmSwapsQuoteQueryKey(
  options: Parameters<typeof client.v2.evm.swaps.quote.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/swaps/quote', keyArgs] as const
}

export function getV2EvmSwapsQuoteQueryOptions(
  options: Parameters<typeof client.v2.evm.swaps.quote.get>[0],
) {
  return {
    queryKey: getV2EvmSwapsQuoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm.swaps.quote.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmSwapsQuote<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmSwapsQuoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.evm.swaps.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EvmSwapsQuoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm.swaps.quote.get({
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

export function getPostV2EvmSwapsMutationKey() {
  return ['v2', '/v2/evm/swaps', 'POST'] as const
}

export function getPostV2EvmSwapsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.swaps.post>[0]
      options?: Parameters<typeof client.v2.evm.swaps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSwapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.swaps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSwaps<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.evm.swaps.post>[0]
            options?: Parameters<typeof client.v2.evm.swaps.post>[1]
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
  const mutationDefaults = getPostV2EvmSwapsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EvmTokenBalancesNetworkAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/evm/token-balances/{network}/{address}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2EvmTokenBalancesNetworkAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EvmTokenBalancesNetworkAddressQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.evm['token-balances'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EvmTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.evm)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EvmTokenBalancesNetworkAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2EvmTokenBalancesNetworkAddressQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.evm['token-balances'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EvmFaucetMutationKey() {
  return ['v2', '/v2/evm/faucet', 'POST'] as const
}

export function getPostV2EvmFaucetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.faucet.post>[0]
      options?: Parameters<typeof client.v2.evm.faucet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmFaucetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.faucet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.evm.faucet.post>[0]
            options?: Parameters<typeof client.v2.evm.faucet.post>[1]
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
  const mutationDefaults = getPostV2EvmFaucetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PolicyEnginePoliciesQueryKey(
  options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/policy-engine/policies', keyArgs] as const
}

export function getV2PolicyEnginePoliciesQueryOptions(
  options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0],
) {
  return {
    queryKey: getV2PolicyEnginePoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['policy-engine'].policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PolicyEnginePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PolicyEnginePoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PolicyEnginePoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['policy-engine'].policies.get({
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

export function getPostV2PolicyEnginePoliciesMutationKey() {
  return ['v2', '/v2/policy-engine/policies', 'POST'] as const
}

export function getPostV2PolicyEnginePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[0]
      options?: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEnginePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine'].policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEnginePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[0]
            options?: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[1]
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
  const mutationDefaults = getPostV2PolicyEnginePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2PolicyEngineSimulateMutationKey() {
  return ['v2', '/v2/policy-engine/simulate', 'POST'] as const
}

export function getPostV2PolicyEngineSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[0]
      options?: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEngineSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine'].simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEngineSimulate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[0]
            options?: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[1]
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
  const mutationDefaults = getPostV2PolicyEngineSimulateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PolicyEnginePoliciesPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/policy-engine/policies/{policyId}', toValue(params), keyArgs] as const
}

export function getV2PolicyEnginePoliciesPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PolicyEnginePoliciesPolicyIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PolicyEnginePoliciesPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PolicyEnginePoliciesPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PolicyEnginePoliciesPolicyIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['policy-engine']
          .policies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2PolicyEnginePoliciesPolicyIdMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}', 'PUT'] as const
}

export function getPutV2PolicyEnginePoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2PolicyEnginePoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']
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
  const mutationDefaults = getPutV2PolicyEnginePoliciesPolicyIdMutationOptions<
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

export function getDeleteV2PolicyEnginePoliciesPolicyIdMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}', 'DELETE'] as const
}

export function getDeleteV2PolicyEnginePoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PolicyEnginePoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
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
  const mutationDefaults = getDeleteV2PolicyEnginePoliciesPolicyIdMutationOptions<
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

export function getPostV2PolicyEnginePoliciesPolicyIdPauseMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}/pause', 'POST'] as const
}

export function getPostV2PolicyEnginePoliciesPolicyIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEnginePoliciesPolicyIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(toValue(params))
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEnginePoliciesPolicyIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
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
  const mutationDefaults = getPostV2PolicyEnginePoliciesPolicyIdPauseMutationOptions<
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

export function getPostV2PolicyEnginePoliciesPolicyIdResumeMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}/resume', 'POST'] as const
}

export function getPostV2PolicyEnginePoliciesPolicyIdResumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEnginePoliciesPolicyIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(toValue(params))
        .resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEnginePoliciesPolicyIdResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['policy-engine']['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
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
  const mutationDefaults = getPostV2PolicyEnginePoliciesPolicyIdResumeMutationOptions<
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

export function getV2SolanaAccountsQueryKey(
  options?: Parameters<typeof client.v2.solana.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/solana/accounts', keyArgs] as const
}

export function getV2SolanaAccountsQueryOptions(
  options?: Parameters<typeof client.v2.solana.accounts.get>[0],
) {
  return {
    queryKey: getV2SolanaAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.solana.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SolanaAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.solana.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.solana.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.solana.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SolanaAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.solana.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SolanaAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.solana.accounts.get({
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

export function getPostV2SolanaAccountsMutationKey() {
  return ['v2', '/v2/solana/accounts', 'POST'] as const
}

export function getPostV2SolanaAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.accounts.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.solana.accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.solana.accounts.post>[0]
            options: Parameters<typeof client.v2.solana.accounts.post>[1]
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
  const mutationDefaults = getPostV2SolanaAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SolanaAccountsAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>,
) {
  return ['v2', '/v2/solana/accounts/{address}', toValue(params)] as const
}

export function getV2SolanaAccountsAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SolanaAccountsAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.solana
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SolanaAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SolanaAccountsAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SolanaAccountsAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.solana
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2SolanaAccountsAddressMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}', 'PUT'] as const
}

export function getPutV2SolanaAccountsAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2SolanaAccountsAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2SolanaAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[1]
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
  const mutationDefaults = getPutV2SolanaAccountsAddressMutationOptions<TError, TOnMutateResult>(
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

export function getV2SolanaAccountsByNameNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana.accounts)['by-name']>[0]>,
) {
  return ['v2', '/v2/solana/accounts/by-name/{name}', toValue(params)] as const
}

export function getV2SolanaAccountsByNameNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana.accounts)['by-name']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SolanaAccountsByNameNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.solana.accounts['by-name'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SolanaAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana.accounts)['by-name']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SolanaAccountsByNameNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SolanaAccountsByNameNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.solana.accounts['by-name'](toValue(params)).get({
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

export function getPostV2SolanaAccountsImportMutationKey() {
  return ['v2', '/v2/solana/accounts/import', 'POST'] as const
}

export function getPostV2SolanaAccountsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.accounts.import.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.solana.accounts.import.post>[0]
            options: Parameters<typeof client.v2.solana.accounts.import.post>[1]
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
  const mutationDefaults = getPostV2SolanaAccountsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2SolanaAccountsAddressExportMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}/export', 'POST'] as const
}

export function getPostV2SolanaAccountsAddressExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsAddressExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana
        .accounts(toValue(params))
        .export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsAddressExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[1]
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
  const mutationDefaults = getPostV2SolanaAccountsAddressExportMutationOptions<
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

export function getPostV2SolanaAccountsExportByNameNameMutationKey() {
  return ['v2', '/v2/solana/accounts/export/by-name/{name}', 'POST'] as const
}

export function getPostV2SolanaAccountsExportByNameNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana.accounts.export)['by-name']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>[0]
      options: Parameters<
        ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsExportByNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.export['by-name'](
        toValue(params),
      ).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsExportByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana.accounts.export)['by-name']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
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
  const mutationDefaults = getPostV2SolanaAccountsExportByNameNameMutationOptions<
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

export function getPostV2SolanaAccountsAddressSignTransactionMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}/sign/transaction', 'POST'] as const
}

export function getPostV2SolanaAccountsAddressSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsAddressSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana
        .accounts(toValue(params))
        .sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsAddressSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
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
  const mutationDefaults = getPostV2SolanaAccountsAddressSignTransactionMutationOptions<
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

export function getPostV2SolanaAccountsAddressSignMessageMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}/sign/message', 'POST'] as const
}

export function getPostV2SolanaAccountsAddressSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsAddressSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana
        .accounts(toValue(params))
        .sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsAddressSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.solana.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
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
  const mutationDefaults = getPostV2SolanaAccountsAddressSignMessageMutationOptions<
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

export function getPostV2SolanaAccountsSendTransactionMutationKey() {
  return ['v2', '/v2/solana/accounts/send/transaction', 'POST'] as const
}

export function getPostV2SolanaAccountsSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsSendTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[0]
            options: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[1]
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
  const mutationDefaults = getPostV2SolanaAccountsSendTransactionMutationOptions<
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

export function getPostV2SolanaFaucetMutationKey() {
  return ['v2', '/v2/solana/faucet', 'POST'] as const
}

export function getPostV2SolanaFaucetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.faucet.post>[0]
      options?: Parameters<typeof client.v2.solana.faucet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaFaucetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.faucet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.solana.faucet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.solana.faucet.post>[0]
            options?: Parameters<typeof client.v2.solana.faucet.post>[1]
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
  const mutationDefaults = getPostV2SolanaFaucetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SolanaTokenBalancesNetworkAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/solana/token-balances/{network}/{address}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2SolanaTokenBalancesNetworkAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2SolanaTokenBalancesNetworkAddressQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.solana['token-balances'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SolanaTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.solana)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SolanaTokenBalancesNetworkAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2SolanaTokenBalancesNetworkAddressQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.solana['token-balances'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2DataQueryRunMutationKey() {
  return ['v2', '/v2/data/query/run', 'POST'] as const
}

export function getPostV2DataQueryRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.run.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.data.query.run.post>[0]
      options?: Parameters<typeof client.v2.data.query.run.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DataQueryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.query.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DataQueryRun<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.data.query.run.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.data.query.run.post>[0]
            options?: Parameters<typeof client.v2.data.query.run.post>[1]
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
  const mutationDefaults = getPostV2DataQueryRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DataQueryGrammarQueryKey() {
  return ['v2', '/v2/data/query/grammar'] as const
}

export function getV2DataQueryGrammarQueryOptions(
  options?: Parameters<typeof client.v2.data.query.grammar.get>[0],
) {
  return {
    queryKey: getV2DataQueryGrammarQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.query.grammar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataQueryGrammar<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataQueryGrammarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.query.grammar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DataQueryGrammarQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.query.grammar.get({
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

export function getV2DataQuerySchemaQueryKey(
  options?: Parameters<typeof client.v2.data.query.schema.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/query/schema', keyArgs] as const
}

export function getV2DataQuerySchemaQueryOptions(
  options?: Parameters<typeof client.v2.data.query.schema.get>[0],
) {
  return {
    queryKey: getV2DataQuerySchemaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.query.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataQuerySchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataQuerySchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.query.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DataQuerySchemaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.query.schema.get({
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

export function getV2DataEvmTokenOwnershipNetworkAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.data.evm)['token-ownership']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0]
  >,
) {
  return [
    'v2',
    '/v2/data/evm/token-ownership/{network}/{address}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2DataEvmTokenOwnershipNetworkAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.data.evm)['token-ownership']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2DataEvmTokenOwnershipNetworkAddressQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.evm['token-ownership'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataEvmTokenOwnershipNetworkAddress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.data.evm)['token-ownership']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataEvmTokenOwnershipNetworkAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DataEvmTokenOwnershipNetworkAddressQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.evm['token-ownership'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DataEvmTokenBalancesNetworkAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.data.evm)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/evm/token-balances/{network}/{address}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2DataEvmTokenBalancesNetworkAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.data.evm)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DataEvmTokenBalancesNetworkAddressQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.evm['token-balances'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataEvmTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.data.evm)['token-balances']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataEvmTokenBalancesNetworkAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2DataEvmTokenBalancesNetworkAddressQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.evm['token-balances'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsQueryKey(
  options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/webhooks/subscriptions', keyArgs] as const
}

export function getV2DataWebhooksSubscriptionsQueryOptions(
  options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0],
) {
  return {
    queryKey: getV2DataWebhooksSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.webhooks.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataWebhooksSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataWebhooksSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DataWebhooksSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.webhooks.subscriptions.get({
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

export function getPostV2DataWebhooksSubscriptionsMutationKey() {
  return ['v2', '/v2/data/webhooks/subscriptions', 'POST'] as const
}

export function getPostV2DataWebhooksSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[0]
      options?: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DataWebhooksSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.webhooks.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DataWebhooksSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[0]
            options?: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[1]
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
  const mutationDefaults = getPostV2DataWebhooksSubscriptionsMutationOptions<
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

export function getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
) {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', toValue(params)] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataWebhooksSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationKey() {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', 'PUT'] as const
}

export function getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[1]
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
  const mutationDefaults = getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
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

export function getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationKey() {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']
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
  const mutationDefaults = getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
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

export function getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/events',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/matches',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0]
  >,
) {
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/matches/{matchId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .matches(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']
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
                  ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(toValue(params))
          .matches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .deliveries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdDeliveries<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(toValue(params))
          .deliveries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0]
  >,
) {
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries/{deliveryId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(toValue(params))
        .deliveries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.data.webhooks.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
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
                  ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.data.webhooks
          .subscriptions(toValue(params))
          .deliveries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2X402VerifyMutationKey() {
  return ['v2', '/v2/x402/verify', 'POST'] as const
}

export function getPostV2X402VerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.verify.post>[0]
      options?: Parameters<typeof client.v2.x402.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402VerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402Verify<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.x402.verify.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.x402.verify.post>[0]
            options?: Parameters<typeof client.v2.x402.verify.post>[1]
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
  const mutationDefaults = getPostV2X402VerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2X402SettleMutationKey() {
  return ['v2', '/v2/x402/settle', 'POST'] as const
}

export function getPostV2X402SettleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.settle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.settle.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.settle.post>[0]
      options?: Parameters<typeof client.v2.x402.settle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402SettleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.settle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402Settle<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.settle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.x402.settle.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.x402.settle.post>[0]
            options?: Parameters<typeof client.v2.x402.settle.post>[1]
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
  const mutationDefaults = getPostV2X402SettleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2X402SupportedQueryKey() {
  return ['v2', '/v2/x402/supported'] as const
}

export function getV2X402SupportedQueryOptions(
  options?: Parameters<typeof client.v2.x402.supported.get>[0],
) {
  return {
    queryKey: getV2X402SupportedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.x402.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2X402Supported<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.supported.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.supported.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.supported.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2X402SupportedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2X402SupportedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.x402.supported.get({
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

export function getV2X402DiscoveryResourcesQueryKey(
  options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/resources', keyArgs] as const
}

export function getV2X402DiscoveryResourcesQueryOptions(
  options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0],
) {
  return {
    queryKey: getV2X402DiscoveryResourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.x402.discovery.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2X402DiscoveryResources<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2X402DiscoveryResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2X402DiscoveryResourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.x402.discovery.resources.get({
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

export function getV2X402DiscoveryMerchantQueryKey(
  options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/merchant', keyArgs] as const
}

export function getV2X402DiscoveryMerchantQueryOptions(
  options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0],
) {
  return {
    queryKey: getV2X402DiscoveryMerchantQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.x402.discovery.merchant.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2X402DiscoveryMerchant<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2X402DiscoveryMerchantQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2X402DiscoveryMerchantQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.x402.discovery.merchant.get({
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

export function getV2X402DiscoverySearchQueryKey(
  options?: Parameters<typeof client.v2.x402.discovery.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/search', keyArgs] as const
}

export function getV2X402DiscoverySearchQueryOptions(
  options?: Parameters<typeof client.v2.x402.discovery.search.get>[0],
) {
  return {
    queryKey: getV2X402DiscoverySearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.x402.discovery.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2X402DiscoverySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2X402DiscoverySearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2X402DiscoverySearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.x402.discovery.search.get({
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

export function getPostV2X402DiscoveryMcpMutationKey() {
  return ['v2', '/v2/x402/discovery/mcp', 'POST'] as const
}

export function getPostV2X402DiscoveryMcpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.discovery.mcp.post>[0]
      options?: Parameters<typeof client.v2.x402.discovery.mcp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402DiscoveryMcpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.discovery.mcp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402DiscoveryMcp<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.x402.discovery.mcp.post>[0]
            options?: Parameters<typeof client.v2.x402.discovery.mcp.post>[1]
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
  const mutationDefaults = getPostV2X402DiscoveryMcpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2X402DiscoveryBundlesQueryKey() {
  return ['v2', '/v2/x402/discovery/bundles'] as const
}

export function getV2X402DiscoveryBundlesQueryOptions(
  options?: Parameters<typeof client.v2.x402.discovery.bundles.get>[0],
) {
  return {
    queryKey: getV2X402DiscoveryBundlesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.x402.discovery.bundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2X402DiscoveryBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2X402DiscoveryBundlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.bundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2X402DiscoveryBundlesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.x402.discovery.bundles.get({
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

export function getV2X402DiscoveryBundlesBundleSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.x402.discovery.bundles>[0]>,
) {
  return ['v2', '/v2/x402/discovery/bundles/{bundleSlug}', toValue(params)] as const
}

export function getV2X402DiscoveryBundlesBundleSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.x402.discovery.bundles>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2X402DiscoveryBundlesBundleSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.x402.discovery
        .bundles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2X402DiscoveryBundlesBundleSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.x402.discovery.bundles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2X402DiscoveryBundlesBundleSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2X402DiscoveryBundlesBundleSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.x402.discovery
          .bundles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2X402ValidateMutationKey() {
  return ['v2', '/v2/x402/validate', 'POST'] as const
}

export function getPostV2X402ValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.validate.post>[0]
      options?: Parameters<typeof client.v2.x402.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402ValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402Validate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.x402.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.x402.validate.post>[0]
            options?: Parameters<typeof client.v2.x402.validate.post>[1]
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
  const mutationDefaults = getPostV2X402ValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampVerificationsMutationKey() {
  return ['v2', '/v2/onramp/verifications', 'POST'] as const
}

export function getPostV2OnrampVerificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.verifications.post>[0]
      options?: Parameters<typeof client.v2.onramp.verifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.verifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.verifications.post>[0]
            options?: Parameters<typeof client.v2.onramp.verifications.post>[1]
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
  const mutationDefaults = getPostV2OnrampVerificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampVerificationsVerificationIdSubmitMutationKey() {
  return ['v2', '/v2/onramp/verifications/{verificationId}/submit', 'POST'] as const
}

export function getPostV2OnrampVerificationsVerificationIdSubmitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.onramp.verifications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampVerificationsVerificationIdSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp
        .verifications(toValue(params))
        .submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampVerificationsVerificationIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.onramp.verifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.onramp.verifications>['submit']['post']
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
  const mutationDefaults = getPostV2OnrampVerificationsVerificationIdSubmitMutationOptions<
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

export function getPostV2OnrampOrdersMutationKey() {
  return ['v2', '/v2/onramp/orders', 'POST'] as const
}

export function getPostV2OnrampOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.orders.post>[0]
      options?: Parameters<typeof client.v2.onramp.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.orders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.orders.post>[0]
            options?: Parameters<typeof client.v2.onramp.orders.post>[1]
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
  const mutationDefaults = getPostV2OnrampOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OnrampOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.onramp.orders>[0]>,
) {
  return ['v2', '/v2/onramp/orders/{orderId}', toValue(params)] as const
}

export function getV2OnrampOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.onramp.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.onramp.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2OnrampOrdersOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.onramp
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2OnrampOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.onramp.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OnrampOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.onramp.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2OnrampOrdersOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.onramp
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2OnrampSessionsMutationKey() {
  return ['v2', '/v2/onramp/sessions', 'POST'] as const
}

export function getPostV2OnrampSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.sessions.post>[0]
      options?: Parameters<typeof client.v2.onramp.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.sessions.post>[0]
            options?: Parameters<typeof client.v2.onramp.sessions.post>[1]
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
  const mutationDefaults = getPostV2OnrampSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampMobileSessionsChallengesMutationKey() {
  return ['v2', '/v2/onramp/mobile/sessions/challenges', 'POST'] as const
}

export function getPostV2OnrampMobileSessionsChallengesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileSessionsChallengesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.sessions.challenges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileSessionsChallenges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[1]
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
  const mutationDefaults = getPostV2OnrampMobileSessionsChallengesMutationOptions<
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

export function getPostV2OnrampMobileSessionsMutationKey() {
  return ['v2', '/v2/onramp/mobile/sessions', 'POST'] as const
}

export function getPostV2OnrampMobileSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.mobile.sessions.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.mobile.sessions.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.sessions.post>[1]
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
  const mutationDefaults = getPostV2OnrampMobileSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampMobileAttestationChallengesMutationKey() {
  return ['v2', '/v2/onramp/mobile/attestation/challenges', 'POST'] as const
}

export function getPostV2OnrampMobileAttestationChallengesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileAttestationChallengesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.attestation.challenges.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileAttestationChallenges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[1]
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
  const mutationDefaults = getPostV2OnrampMobileAttestationChallengesMutationOptions<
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

export function getPostV2OnrampMobileAttestationRegistrationsMutationKey() {
  return ['v2', '/v2/onramp/mobile/attestation/registrations', 'POST'] as const
}

export function getPostV2OnrampMobileAttestationRegistrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileAttestationRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.attestation.registrations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileAttestationRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[0]
            options?: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[1]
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
  const mutationDefaults = getPostV2OnrampMobileAttestationRegistrationsMutationOptions<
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

export function getPostV2OnrampLimitsMutationKey() {
  return ['v2', '/v2/onramp/limits', 'POST'] as const
}

export function getPostV2OnrampLimitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.limits.post>[0]
      options?: Parameters<typeof client.v2.onramp.limits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.limits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.limits.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.limits.post>[0]
            options?: Parameters<typeof client.v2.onramp.limits.post>[1]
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
  const mutationDefaults = getPostV2OnrampLimitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampLimitsUpgradeMutationKey() {
  return ['v2', '/v2/onramp/limits/upgrade', 'POST'] as const
}

export function getPostV2OnrampLimitsUpgradeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.limits.upgrade.post>[0]
      options?: Parameters<typeof client.v2.onramp.limits.upgrade.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampLimitsUpgradeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.limits.upgrade.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampLimitsUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.onramp.limits.upgrade.post>[0]
            options?: Parameters<typeof client.v2.onramp.limits.upgrade.post>[1]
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
  const mutationDefaults = getPostV2OnrampLimitsUpgradeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentMethodsQueryKey(
  options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-methods', keyArgs] as const
}

export function getV2PaymentMethodsQueryOptions(
  options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0],
) {
  return {
    queryKey: getV2PaymentMethodsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-methods'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentMethods<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PaymentMethodsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-methods'].get({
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

export function getV2PaymentMethodsPaymentMethodIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-methods']>[0]>,
) {
  return ['v2', '/v2/payment-methods/{paymentMethodId}', toValue(params)] as const
}

export function getV2PaymentMethodsPaymentMethodIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-methods']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['payment-methods']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentMethodsPaymentMethodIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['payment-methods'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2PaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['payment-methods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentMethodsPaymentMethodIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-methods']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentMethodsPaymentMethodIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['payment-methods'](toValue(params)).get({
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
