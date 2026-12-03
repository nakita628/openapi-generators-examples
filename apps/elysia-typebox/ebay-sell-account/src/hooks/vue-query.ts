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

export function getAdvertisingEligibilityKey() {
  return ['advertising_eligibility'] as const
}

export function getCustomPolicyKey() {
  return ['custom_policy'] as const
}

export function getFulfillmentPolicyKey() {
  return ['fulfillment_policy'] as const
}

export function getKycKey() {
  return ['kyc'] as const
}

export function getPaymentPolicyKey() {
  return ['payment_policy'] as const
}

export function getPaymentsProgramKey() {
  return ['payments_program'] as const
}

export function getPrivilegeKey() {
  return ['privilege'] as const
}

export function getProgramKey() {
  return ['program'] as const
}

export function getRateTableKey() {
  return ['rate_table'] as const
}

export function getReturnPolicyKey() {
  return ['return_policy'] as const
}

export function getSalesTaxKey() {
  return ['sales_tax'] as const
}

export function getSubscriptionKey() {
  return ['subscription'] as const
}

export function getAdvertisingEligibilityQueryKey(
  options: Parameters<typeof client.advertising_eligibility.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advertising_eligibility', '/advertising_eligibility', keyArgs] as const
}

export function getAdvertisingEligibilityQueryOptions(
  options: Parameters<typeof client.advertising_eligibility.get>[0],
) {
  return {
    queryKey: getAdvertisingEligibilityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.advertising_eligibility.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdvertisingEligibility<
  TData = Extract<
    Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdvertisingEligibilityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.advertising_eligibility.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdvertisingEligibilityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.advertising_eligibility.get({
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

export function getCustomPolicyIndexQueryKey(
  options: Parameters<typeof client.custom_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_policy', '/custom_policy/', keyArgs] as const
}

export function getCustomPolicyIndexQueryOptions(
  options: Parameters<typeof client.custom_policy.get>[0],
) {
  return {
    queryKey: getCustomPolicyIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.custom_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomPolicyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomPolicyIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.custom_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomPolicyIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.custom_policy.get({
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

export function getPostCustomPolicyIndexMutationKey() {
  return ['custom_policy', '/custom_policy/', 'POST'] as const
}

export function getPostCustomPolicyIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.custom_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.custom_policy.post>[0]
      options: Parameters<typeof client.custom_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomPolicyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.custom_policy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.custom_policy.post>[0]
            options: Parameters<typeof client.custom_policy.post>[1]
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
  const mutationDefaults = getPostCustomPolicyIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomPolicyCustomPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_policy>[0]>,
) {
  return ['custom_policy', '/custom_policy/{custom_policy_id}', toValue(params)] as const
}

export function getCustomPolicyCustomPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_policy>[0]>,
  options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomPolicyCustomPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custom_policy(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomPolicyCustomPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_policy>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomPolicyCustomPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomPolicyCustomPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custom_policy(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCustomPolicyCustomPolicyIdMutationKey() {
  return ['custom_policy', '/custom_policy/{custom_policy_id}', 'PUT'] as const
}

export function getPutCustomPolicyCustomPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_policy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_policy>['put']>[0]
      options: Parameters<ReturnType<typeof client.custom_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomPolicyCustomPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_policy(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomPolicyCustomPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.custom_policy>['put']>[0]
            options: Parameters<ReturnType<typeof client.custom_policy>['put']>[1]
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
  const mutationDefaults = getPutCustomPolicyCustomPolicyIdMutationOptions<TError, TOnMutateResult>(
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

export function getFulfillmentPolicyQueryKey(
  options: Parameters<typeof client.fulfillment_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy', keyArgs] as const
}

export function getFulfillmentPolicyQueryOptions(
  options: Parameters<typeof client.fulfillment_policy.get>[0],
) {
  return {
    queryKey: getFulfillmentPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fulfillment_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFulfillmentPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFulfillmentPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFulfillmentPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fulfillment_policy.get({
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

export function getPostFulfillmentPolicyIndexMutationKey() {
  return ['fulfillment_policy', '/fulfillment_policy/', 'POST'] as const
}

export function getPostFulfillmentPolicyIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fulfillment_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fulfillment_policy.post>[0]
      options?: Parameters<typeof client.fulfillment_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFulfillmentPolicyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fulfillment_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFulfillmentPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fulfillment_policy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fulfillment_policy.post>[0]
            options?: Parameters<typeof client.fulfillment_policy.post>[1]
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
  const mutationDefaults = getPostFulfillmentPolicyIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFulfillmentPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy/get_by_policy_name', keyArgs] as const
}

export function getFulfillmentPolicyGetByPolicyNameQueryOptions(
  options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0],
) {
  return {
    queryKey: getFulfillmentPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fulfillment_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFulfillmentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFulfillmentPolicyGetByPolicyNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFulfillmentPolicyGetByPolicyNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fulfillment_policy.get_by_policy_name.get({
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

export function getFulfillmentPolicyFulfillmentPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fulfillment_policy>[0]>,
) {
  return [
    'fulfillment_policy',
    '/fulfillment_policy/{fulfillmentPolicyId}',
    toValue(params),
  ] as const
}

export function getFulfillmentPolicyFulfillmentPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fulfillment_policy>[0]>,
  options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0],
) {
  return {
    queryKey: computed(() => getFulfillmentPolicyFulfillmentPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .fulfillment_policy(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFulfillmentPolicyFulfillmentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fulfillment_policy>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFulfillmentPolicyFulfillmentPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFulfillmentPolicyFulfillmentPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .fulfillment_policy(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFulfillmentPolicyFulfillmentPolicyIdMutationKey() {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', 'PUT'] as const
}

export function getPutFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fulfillment_policy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFulfillmentPolicyFulfillmentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fulfillment_policy(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fulfillment_policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.fulfillment_policy>['put']>[1]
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
  const mutationDefaults = getPutFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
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

export function getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationKey() {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', 'DELETE'] as const
}

export function getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fulfillment_policy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fulfillment_policy(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fulfillment_policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fulfillment_policy>['delete']>[1]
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
  const mutationDefaults = getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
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

export function getKycQueryKey() {
  return ['kyc', '/kyc'] as const
}

export function getKycQueryOptions(options?: Parameters<typeof client.kyc.get>[0]) {
  return {
    queryKey: getKycQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kyc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKyc<
  TData = Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
          ReturnType<typeof getKycQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kyc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKycQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kyc.get({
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

export function getPaymentPolicyQueryKey(options: Parameters<typeof client.payment_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy', keyArgs] as const
}

export function getPaymentPolicyQueryOptions(
  options: Parameters<typeof client.payment_policy.get>[0],
) {
  return {
    queryKey: getPaymentPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment_policy.get({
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

export function getPostPaymentPolicyMutationKey() {
  return ['payment_policy', '/payment_policy', 'POST'] as const
}

export function getPostPaymentPolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment_policy.post>[0]
      options?: Parameters<typeof client.payment_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payment_policy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payment_policy.post>[0]
            options?: Parameters<typeof client.payment_policy.post>[1]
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
  const mutationDefaults = getPostPaymentPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy/get_by_policy_name', keyArgs] as const
}

export function getPaymentPolicyGetByPolicyNameQueryOptions(
  options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0],
) {
  return {
    queryKey: getPaymentPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentPolicyGetByPolicyNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentPolicyGetByPolicyNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment_policy.get_by_policy_name.get({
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

export function getPaymentPolicyPaymentPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_policy>[0]>,
) {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', toValue(params)] as const
}

export function getPaymentPolicyPaymentPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_policy>[0]>,
  options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentPolicyPaymentPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payment_policy(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentPolicyPaymentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_policy>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentPolicyPaymentPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentPolicyPaymentPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payment_policy(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPaymentPolicyPaymentPolicyIdMutationKey() {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', 'PUT'] as const
}

export function getPutPaymentPolicyPaymentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payment_policy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_policy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.payment_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentPolicyPaymentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_policy(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payment_policy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.payment_policy>['put']>[1]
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
  const mutationDefaults = getPutPaymentPolicyPaymentPolicyIdMutationOptions<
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

export function getDeletePaymentPolicyPaymentPolicyIdMutationKey() {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', 'DELETE'] as const
}

export function getDeletePaymentPolicyPaymentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payment_policy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentPolicyPaymentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_policy(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payment_policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.payment_policy>['delete']>[1]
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
  const mutationDefaults = getDeletePaymentPolicyPaymentPolicyIdMutationOptions<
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

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payments_program>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.payments_program>>[0]>,
) {
  return [
    'payments_program',
    '/payments_program/{marketplace_id}/{payments_program_type}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payments_program>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.payments_program>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payments_program(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsProgramMarketplaceIdPaymentsProgramType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments_program>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.payments_program>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payments_program(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payments_program>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.payments_program>>[0]>,
) {
  return [
    'payments_program',
    '/payments_program/{marketplace_id}/{payments_program_type}/onboarding',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payments_program>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.payments_program>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payments_program(toValue(params))(toValue(params2))
        .onboarding.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments_program>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.payments_program>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payments_program(toValue(params))(toValue(params2))
          .onboarding.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPrivilegeQueryKey() {
  return ['privilege', '/privilege'] as const
}

export function getPrivilegeQueryOptions(options?: Parameters<typeof client.privilege.get>[0]) {
  return {
    queryKey: getPrivilegeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.privilege.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePrivilege<
  TData = Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
          ReturnType<typeof getPrivilegeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.privilege.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPrivilegeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.privilege.get({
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

export function getProgramGetOptedInProgramsQueryKey() {
  return ['program', '/program/get_opted_in_programs'] as const
}

export function getProgramGetOptedInProgramsQueryOptions(
  options?: Parameters<typeof client.program.get_opted_in_programs.get>[0],
) {
  return {
    queryKey: getProgramGetOptedInProgramsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.program.get_opted_in_programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProgramGetOptedInPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProgramGetOptedInProgramsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProgramGetOptedInProgramsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.program.get_opted_in_programs.get({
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

export function getPostProgramOptInMutationKey() {
  return ['program', '/program/opt_in', 'POST'] as const
}

export function getPostProgramOptInMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.program.opt_in.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.program.opt_in.post>[0]
      options?: Parameters<typeof client.program.opt_in.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProgramOptInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.program.opt_in.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProgramOptIn<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.program.opt_in.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.program.opt_in.post>[0]
            options?: Parameters<typeof client.program.opt_in.post>[1]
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
  const mutationDefaults = getPostProgramOptInMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProgramOptOutMutationKey() {
  return ['program', '/program/opt_out', 'POST'] as const
}

export function getPostProgramOptOutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_out.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.program.opt_out.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.program.opt_out.post>[0]
      options?: Parameters<typeof client.program.opt_out.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProgramOptOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.program.opt_out.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProgramOptOut<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_out.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.program.opt_out.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.program.opt_out.post>[0]
            options?: Parameters<typeof client.program.opt_out.post>[1]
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
  const mutationDefaults = getPostProgramOptOutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRateTableQueryKey(options?: Parameters<typeof client.rate_table.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rate_table', '/rate_table', keyArgs] as const
}

export function getRateTableQueryOptions(options?: Parameters<typeof client.rate_table.get>[0]) {
  return {
    queryKey: getRateTableQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rate_table.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRateTable<
  TData = Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
          ReturnType<typeof getRateTableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_table.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRateTableQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rate_table.get({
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

export function getReturnPolicyQueryKey(options: Parameters<typeof client.return_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy', keyArgs] as const
}

export function getReturnPolicyQueryOptions(
  options: Parameters<typeof client.return_policy.get>[0],
) {
  return {
    queryKey: getReturnPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.return_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReturnPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
          ReturnType<typeof getReturnPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReturnPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.return_policy.get({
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

export function getPostReturnPolicyMutationKey() {
  return ['return_policy', '/return_policy', 'POST'] as const
}

export function getPostReturnPolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.return_policy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.return_policy.post>[0]
      options?: Parameters<typeof client.return_policy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReturnPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.return_policy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReturnPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.return_policy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.return_policy.post>[0]
            options?: Parameters<typeof client.return_policy.post>[1]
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
  const mutationDefaults = getPostReturnPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReturnPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy/get_by_policy_name', keyArgs] as const
}

export function getReturnPolicyGetByPolicyNameQueryOptions(
  options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0],
) {
  return {
    queryKey: getReturnPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.return_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReturnPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReturnPolicyGetByPolicyNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReturnPolicyGetByPolicyNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.return_policy.get_by_policy_name.get({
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

export function getReturnPolicyReturnPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.return_policy>[0]>,
) {
  return ['return_policy', '/return_policy/{return_policy_id}', toValue(params)] as const
}

export function getReturnPolicyReturnPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.return_policy>[0]>,
  options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0],
) {
  return {
    queryKey: computed(() => getReturnPolicyReturnPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .return_policy(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReturnPolicyReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.return_policy>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReturnPolicyReturnPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReturnPolicyReturnPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .return_policy(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutReturnPolicyReturnPolicyIdMutationKey() {
  return ['return_policy', '/return_policy/{return_policy_id}', 'PUT'] as const
}

export function getPutReturnPolicyReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.return_policy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.return_policy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.return_policy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReturnPolicyReturnPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.return_policy(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.return_policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.return_policy>['put']>[0]
            options?: Parameters<ReturnType<typeof client.return_policy>['put']>[1]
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
  const mutationDefaults = getPutReturnPolicyReturnPolicyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteReturnPolicyReturnPolicyIdMutationKey() {
  return ['return_policy', '/return_policy/{return_policy_id}', 'DELETE'] as const
}

export function getDeleteReturnPolicyReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.return_policy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.return_policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.return_policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReturnPolicyReturnPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.return_policy(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.return_policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.return_policy>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.return_policy>['delete']>[1]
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
  const mutationDefaults = getDeleteReturnPolicyReturnPolicyIdMutationOptions<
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

export function getSalesTaxQueryKey(options: Parameters<typeof client.sales_tax.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_tax', '/sales_tax', keyArgs] as const
}

export function getSalesTaxQueryOptions(options: Parameters<typeof client.sales_tax.get>[0]) {
  return {
    queryKey: getSalesTaxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sales_tax.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalesTax<
  TData = Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
          ReturnType<typeof getSalesTaxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_tax.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalesTaxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sales_tax.get({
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

export function getSalesTaxCountryCodeJurisdictionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_tax>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sales_tax>>[0]>,
) {
  return [
    'sales_tax',
    '/sales_tax/{countryCode}/{jurisdictionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSalesTaxCountryCodeJurisdictionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_tax>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sales_tax>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSalesTaxCountryCodeJurisdictionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sales_tax(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSalesTaxCountryCodeJurisdictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_tax>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sales_tax>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSalesTaxCountryCodeJurisdictionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSalesTaxCountryCodeJurisdictionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sales_tax(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSalesTaxCountryCodeJurisdictionIdMutationKey() {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', 'PUT'] as const
}

export function getPutSalesTaxCountryCodeJurisdictionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_tax>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sales_tax>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSalesTaxCountryCodeJurisdictionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sales_tax(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_tax>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sales_tax>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['put']>[1]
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
  const mutationDefaults = getPutSalesTaxCountryCodeJurisdictionIdMutationOptions<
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

export function getDeleteSalesTaxCountryCodeJurisdictionIdMutationKey() {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', 'DELETE'] as const
}

export function getDeleteSalesTaxCountryCodeJurisdictionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_tax>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sales_tax>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSalesTaxCountryCodeJurisdictionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sales_tax(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales_tax>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sales_tax>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>[1]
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
  const mutationDefaults = getDeleteSalesTaxCountryCodeJurisdictionIdMutationOptions<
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

export function getSubscriptionQueryKey(options?: Parameters<typeof client.subscription.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription', keyArgs] as const
}

export function getSubscriptionQueryOptions(
  options?: Parameters<typeof client.subscription.get>[0],
) {
  return {
    queryKey: getSubscriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscription<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscription.get({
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
