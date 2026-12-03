import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAdvertisingEligibilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(options: Parameters<typeof client.advertising_eligibility.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvertisingEligibilityQueryKey>
  >({
    queryKey: getAdvertisingEligibilityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.advertising_eligibility.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdvertisingEligibility<
  TData = Extract<
    Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advertising_eligibility.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.advertising_eligibility.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdvertisingEligibilityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.advertising_eligibility.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdvertisingEligibilityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCustomPolicyIndexQueryKey(
  options: Parameters<typeof client.custom_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_policy', '/custom_policy/', keyArgs] as const
}

export function getCustomPolicyIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(options: Parameters<typeof client.custom_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomPolicyIndexQueryKey>
  >({
    queryKey: getCustomPolicyIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.custom_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCustomPolicyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.custom_policy.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCustomPolicyIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.custom_policy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCustomPolicyIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCustomPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.custom_policy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.custom_policy.post>[0]
            options: Parameters<typeof client.custom_policy.post>[1]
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
    const mutationDefaults = getPostCustomPolicyIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCustomPolicyCustomPolicyIdQueryKey(
  params: Parameters<typeof client.custom_policy>[0],
) {
  return ['custom_policy', '/custom_policy/{custom_policy_id}', params] as const
}

export function getCustomPolicyCustomPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_policy>[0],
  options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomPolicyCustomPolicyIdQueryKey>
  >({
    queryKey: getCustomPolicyCustomPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_policy(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomPolicyCustomPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.custom_policy>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomPolicyCustomPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.custom_policy>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCustomPolicyCustomPolicyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.custom_policy>[0]) {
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
      const { data, error } = await client.custom_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCustomPolicyCustomPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custom_policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCustomPolicyCustomPolicyIdMutationOptions<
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

export function getFulfillmentPolicyQueryKey(
  options: Parameters<typeof client.fulfillment_policy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy', keyArgs] as const
}

export function getFulfillmentPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(options: Parameters<typeof client.fulfillment_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fulfillment_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFulfillmentPolicyQueryKey>
  >({
    queryKey: getFulfillmentPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fulfillment_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFulfillmentPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.fulfillment_policy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFulfillmentPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFulfillmentPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFulfillmentPolicyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.fulfillment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFulfillmentPolicyIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFulfillmentPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fulfillment_policy', '/fulfillment_policy/get_by_policy_name', keyArgs] as const
}

export function getFulfillmentPolicyGetByPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFulfillmentPolicyGetByPolicyNameQueryKey>
  >({
    queryKey: getFulfillmentPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fulfillment_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFulfillmentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.fulfillment_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFulfillmentPolicyGetByPolicyNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fulfillment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFulfillmentPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFulfillmentPolicyFulfillmentPolicyIdQueryKey(
  params: Parameters<typeof client.fulfillment_policy>[0],
) {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', params] as const
}

export function getFulfillmentPolicyFulfillmentPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fulfillment_policy>[0],
  options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFulfillmentPolicyFulfillmentPolicyIdQueryKey>
  >({
    queryKey: getFulfillmentPolicyFulfillmentPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fulfillment_policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFulfillmentPolicyFulfillmentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.fulfillment_policy>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFulfillmentPolicyFulfillmentPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fulfillment_policy>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFulfillmentPolicyFulfillmentPolicyIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.fulfillment_policy>[0]) {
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
      const { data, error } = await client.fulfillment_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fulfillment_policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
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

export function getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationKey() {
  return ['fulfillment_policy', '/fulfillment_policy/{fulfillmentPolicyId}', 'DELETE'] as const
}

export function getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fulfillment_policy>[0]) {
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
      const { data, error } = await client.fulfillment_policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFulfillmentPolicyFulfillmentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fulfillment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fulfillment_policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFulfillmentPolicyFulfillmentPolicyIdMutationOptions<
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

export function getKycQueryKey() {
  return ['kyc', '/kyc'] as const
}

export function getKycQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(options?: Parameters<typeof client.kyc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKycQueryKey>
  >({
    queryKey: getKycQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kyc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKyc<
  TData = Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kyc.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.kyc.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKycQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kyc.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKycQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPaymentPolicyQueryKey(options: Parameters<typeof client.payment_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy', keyArgs] as const
}

export function getPaymentPolicyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(options: Parameters<typeof client.payment_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentPolicyQueryKey>
  >({
    queryKey: getPaymentPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.payment_policy.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPaymentPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPaymentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payment_policy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payment_policy.post>[0]
            options?: Parameters<typeof client.payment_policy.post>[1]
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
    const mutationDefaults = getPostPaymentPolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPaymentPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_policy', '/payment_policy/get_by_policy_name', keyArgs] as const
}

export function getPaymentPolicyGetByPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentPolicyGetByPolicyNameQueryKey>
  >({
    queryKey: getPaymentPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentPolicyGetByPolicyNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_policy.get_by_policy_name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPaymentPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPaymentPolicyPaymentPolicyIdQueryKey(
  params: Parameters<typeof client.payment_policy>[0],
) {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', params] as const
}

export function getPaymentPolicyPaymentPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_policy>[0],
  options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentPolicyPaymentPolicyIdQueryKey>
  >({
    queryKey: getPaymentPolicyPaymentPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentPolicyPaymentPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payment_policy>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentPolicyPaymentPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment_policy>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentPolicyPaymentPolicyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.payment_policy>[0]) {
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
      const { data, error } = await client.payment_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPaymentPolicyPaymentPolicyIdMutationOptions<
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

export function getDeletePaymentPolicyPaymentPolicyIdMutationKey() {
  return ['payment_policy', '/payment_policy/{payment_policy_id}', 'DELETE'] as const
}

export function getDeletePaymentPolicyPaymentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_policy>[0]) {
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
      const { data, error } = await client.payment_policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePaymentPolicyPaymentPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePaymentPolicyPaymentPolicyIdMutationOptions<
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

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
) {
  return [
    'payments_program',
    '/payments_program/{marketplace_id}/{payments_program_type}',
    params,
    params2,
  ] as const
}

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey>
  >({
    queryKey: getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payments_program(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentsProgramMarketplaceIdPaymentsProgramType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payments_program>[0],
  params2: () => Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.payments_program>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentsProgramMarketplaceIdPaymentsProgramTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey(
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
) {
  return [
    'payments_program',
    '/payments_program/{marketplace_id}/{payments_program_type}/onboarding',
    params,
    params2,
  ] as const
}

export function getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryOptions<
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
  params: Parameters<typeof client.payments_program>[0],
  params2: Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey>
  >({
    queryKey: getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payments_program(params)(params2)
        .onboarding.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding<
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
  params: () => Parameters<typeof client.payments_program>[0],
  params2: () => Parameters<ReturnType<typeof client.payments_program>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.payments_program>>['onboarding']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboardingQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPrivilegeQueryKey() {
  return ['privilege', '/privilege'] as const
}

export function getPrivilegeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(options?: Parameters<typeof client.privilege.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrivilegeQueryKey>
  >({
    queryKey: getPrivilegeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.privilege.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPrivilege<
  TData = Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.privilege.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.privilege.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPrivilegeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.privilege.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPrivilegeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProgramGetOptedInProgramsQueryKey() {
  return ['program', '/program/get_opted_in_programs'] as const
}

export function getProgramGetOptedInProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProgramGetOptedInProgramsQueryKey>
  >({
    queryKey: getProgramGetOptedInProgramsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.program.get_opted_in_programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProgramGetOptedInPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.program.get_opted_in_programs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProgramGetOptedInProgramsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.program.get_opted_in_programs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProgramGetOptedInProgramsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostProgramOptIn<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_in.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.program.opt_in.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.program.opt_in.post>[0]
            options?: Parameters<typeof client.program.opt_in.post>[1]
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
    const mutationDefaults = getPostProgramOptInMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostProgramOptOut<
  TError = Exclude<Awaited<ReturnType<typeof client.program.opt_out.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.program.opt_out.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.program.opt_out.post>[0]
            options?: Parameters<typeof client.program.opt_out.post>[1]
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
    const mutationDefaults = getPostProgramOptOutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRateTableQueryKey(options?: Parameters<typeof client.rate_table.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rate_table', '/rate_table', keyArgs] as const
}

export function getRateTableQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(options?: Parameters<typeof client.rate_table.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRateTableQueryKey>
  >({
    queryKey: getRateTableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rate_table.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRateTable<
  TData = Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rate_table.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.rate_table.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRateTableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rate_table.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRateTableQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReturnPolicyQueryKey(options: Parameters<typeof client.return_policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy', keyArgs] as const
}

export function getReturnPolicyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(options: Parameters<typeof client.return_policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReturnPolicyQueryKey>
  >({
    queryKey: getReturnPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.return_policy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReturnPolicy<
  TData = Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.return_policy.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReturnPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReturnPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostReturnPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.return_policy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.return_policy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.return_policy.post>[0]
            options?: Parameters<typeof client.return_policy.post>[1]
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
    const mutationDefaults = getPostReturnPolicyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReturnPolicyGetByPolicyNameQueryKey(
  options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['return_policy', '/return_policy/get_by_policy_name', keyArgs] as const
}

export function getReturnPolicyGetByPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReturnPolicyGetByPolicyNameQueryKey>
  >({
    queryKey: getReturnPolicyGetByPolicyNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.return_policy.get_by_policy_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReturnPolicyGetByPolicyName<
  TData = Extract<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.return_policy.get_by_policy_name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReturnPolicyGetByPolicyNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.return_policy.get_by_policy_name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReturnPolicyGetByPolicyNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReturnPolicyReturnPolicyIdQueryKey(
  params: Parameters<typeof client.return_policy>[0],
) {
  return ['return_policy', '/return_policy/{return_policy_id}', params] as const
}

export function getReturnPolicyReturnPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.return_policy>[0],
  options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReturnPolicyReturnPolicyIdQueryKey>
  >({
    queryKey: getReturnPolicyReturnPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .return_policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReturnPolicyReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.return_policy>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.return_policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReturnPolicyReturnPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.return_policy>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReturnPolicyReturnPolicyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.return_policy>[0]) {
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
      const { data, error } = await client.return_policy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.return_policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutReturnPolicyReturnPolicyIdMutationOptions<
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

export function getDeleteReturnPolicyReturnPolicyIdMutationKey() {
  return ['return_policy', '/return_policy/{return_policy_id}', 'DELETE'] as const
}

export function getDeleteReturnPolicyReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.return_policy>[0]) {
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
      const { data, error } = await client.return_policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteReturnPolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.return_policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.return_policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteReturnPolicyReturnPolicyIdMutationOptions<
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

export function getSalesTaxQueryKey(options: Parameters<typeof client.sales_tax.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_tax', '/sales_tax', keyArgs] as const
}

export function getSalesTaxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(options: Parameters<typeof client.sales_tax.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesTaxQueryKey>
  >({
    queryKey: getSalesTaxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales_tax.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSalesTax<
  TData = Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales_tax.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sales_tax.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSalesTaxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sales_tax.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSalesTaxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSalesTaxCountryCodeJurisdictionIdQueryKey(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
) {
  return ['sales_tax', '/sales_tax/{countryCode}/{jurisdictionId}', params, params2] as const
}

export function getSalesTaxCountryCodeJurisdictionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSalesTaxCountryCodeJurisdictionIdQueryKey>
  >({
    queryKey: getSalesTaxCountryCodeJurisdictionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sales_tax(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSalesTaxCountryCodeJurisdictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sales_tax>[0],
  params2: () => Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSalesTaxCountryCodeJurisdictionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sales_tax>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSalesTaxCountryCodeJurisdictionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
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
      const { data, error } = await client.sales_tax(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales_tax>[0],
  params2: () => Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSalesTaxCountryCodeJurisdictionIdMutationOptions<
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
  params: Parameters<typeof client.sales_tax>[0],
  params2: Parameters<ReturnType<typeof client.sales_tax>>[0],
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
      const { data, error } = await client.sales_tax(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSalesTaxCountryCodeJurisdictionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sales_tax>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sales_tax>[0],
  params2: () => Parameters<ReturnType<typeof client.sales_tax>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSalesTaxCountryCodeJurisdictionIdMutationOptions<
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

export function getSubscriptionQueryKey(options?: Parameters<typeof client.subscription.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscription', '/subscription', keyArgs] as const
}

export function getSubscriptionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(options?: Parameters<typeof client.subscription.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionQueryKey>
  >({
    queryKey: getSubscriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSubscription<
  TData = Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.subscription.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriptionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
