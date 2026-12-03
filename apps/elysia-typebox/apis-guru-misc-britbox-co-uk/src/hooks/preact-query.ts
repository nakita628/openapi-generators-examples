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

export function getAccountKey() {
  return ['account'] as const
}

export function getAuthorizationKey() {
  return ['authorization'] as const
}

export function getBtKey() {
  return ['bt'] as const
}

export function getCheckSubscriptionKey() {
  return ['check-subscription'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getEeKey() {
  return ['ee'] as const
}

export function getEeBtKey() {
  return ['ee-bt'] as const
}

export function getItemsKey() {
  return ['items'] as const
}

export function getItvKey() {
  return ['itv'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getPageKey() {
  return ['page'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getRegisterKey() {
  return ['register'] as const
}

export function getRequestPasswordResetKey() {
  return ['request-password-reset'] as const
}

export function getResetPasswordKey() {
  return ['reset-password'] as const
}

export function getSamsungPreviewKey() {
  return ['samsung-preview'] as const
}

export function getSchedulesKey() {
  return ['schedules'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getVerifyEmailKey() {
  return ['verify-email'] as const
}

export function getAccountQueryKey(options?: Parameters<typeof client.account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account', keyArgs] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchAccountMutationKey() {
  return ['account', '/account', 'PATCH'] as const
}

export function getPatchAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.patch>[0]
      options?: Parameters<typeof client.account.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.patch>[0]
          options?: Parameters<typeof client.account.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountBillingMethodsQueryKey(
  options?: Parameters<typeof client.account.billing.methods.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/billing/methods', keyArgs] as const
}

export function getAccountBillingMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.billing.methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.methods.get>>['error'], null>,
>(options?: Parameters<typeof client.account.billing.methods.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.billing.methods.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountBillingMethodsQueryKey>
  >({
    queryKey: getAccountBillingMethodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.billing.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountBillingMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.billing.methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.billing.methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBillingMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.billing.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountBillingMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountBillingMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.billing.methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.billing.methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBillingMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.billing.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountBillingMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountBillingMethodsMutationKey() {
  return ['account', '/account/billing/methods', 'POST'] as const
}

export function getPostAccountBillingMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.methods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.billing.methods.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.billing.methods.post>[0]
      options?: Parameters<typeof client.account.billing.methods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountBillingMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.billing.methods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountBillingMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.methods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.billing.methods.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.billing.methods.post>[0]
          options?: Parameters<typeof client.account.billing.methods.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountBillingMethodsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountBillingMethodsIdQueryKey(
  params: Parameters<typeof client.account.billing.methods>[0],
  options?: Parameters<ReturnType<typeof client.account.billing.methods>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/billing/methods/{id}', params, keyArgs] as const
}

export function getAccountBillingMethodsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.billing.methods>[0],
  options?: Parameters<ReturnType<typeof client.account.billing.methods>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountBillingMethodsIdQueryKey>
  >({
    queryKey: getAccountBillingMethodsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.billing
        .methods(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountBillingMethodsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.billing.methods>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBillingMethodsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.billing.methods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountBillingMethodsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountBillingMethodsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.billing.methods>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBillingMethodsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.billing.methods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountBillingMethodsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountBillingMethodsIdMutationKey() {
  return ['account', '/account/billing/methods/{id}', 'DELETE'] as const
}

export function getDeleteAccountBillingMethodsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.billing.methods>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.billing.methods>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.billing.methods>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountBillingMethodsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.billing.methods(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountBillingMethodsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.billing.methods>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.billing.methods>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.billing.methods>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.billing.methods>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountBillingMethodsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountBillingPurchasesQueryKey(
  options?: Parameters<typeof client.account.billing.purchases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/billing/purchases', keyArgs] as const
}

export function getAccountBillingPurchasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.billing.purchases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.purchases.get>>['error'], null>,
>(options?: Parameters<typeof client.account.billing.purchases.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.billing.purchases.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountBillingPurchasesQueryKey>
  >({
    queryKey: getAccountBillingPurchasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.billing.purchases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountBillingPurchases<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.billing.purchases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.purchases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.billing.purchases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBillingPurchasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.billing.purchases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountBillingPurchasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountBillingPurchases<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.billing.purchases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.billing.purchases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.billing.purchases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBillingPurchasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.billing.purchases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountBillingPurchasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountBillingPurchasesMutationKey() {
  return ['account', '/account/billing/purchases', 'POST'] as const
}

export function getPostAccountBillingPurchasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.billing.purchases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.billing.purchases.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.billing.purchases.post>[0]
      options?: Parameters<typeof client.account.billing.purchases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountBillingPurchasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.billing.purchases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountBillingPurchases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.billing.purchases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.billing.purchases.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.billing.purchases.post>[0]
          options?: Parameters<typeof client.account.billing.purchases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountBillingPurchasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountBillingSubscriptionsIdMutationKey() {
  return ['account', '/account/billing/subscriptions/{id}', 'PUT'] as const
}

export function getPutAccountBillingSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountBillingSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.billing.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountBillingSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.billing.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountBillingSubscriptionsIdMutationOptions<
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

export function getDeleteAccountBillingSubscriptionsIdMutationKey() {
  return ['account', '/account/billing/subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteAccountBillingSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountBillingSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.billing
        .subscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountBillingSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.billing.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.billing.subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.billing.subscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountBillingSubscriptionsIdMutationOptions<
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

export function getAccountDevicesQueryKey(
  options?: Parameters<typeof client.account.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/devices', keyArgs] as const
}

export function getAccountDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.account.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountDevicesQueryKey>
  >({
    queryKey: getAccountDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountDevices<
  TData = Extract<Awaited<ReturnType<typeof client.account.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountDevices<
  TData = Extract<Awaited<ReturnType<typeof client.account.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountDevicesMutationKey() {
  return ['account', '/account/devices', 'POST'] as const
}

export function getPostAccountDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.devices.post>[0]
      options?: Parameters<typeof client.account.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.account.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.devices.post>[0]
          options?: Parameters<typeof client.account.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountDevicesAuthorizationMutationKey() {
  return ['account', '/account/devices/authorization', 'POST'] as const
}

export function getPostAccountDevicesAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.devices.authorization.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.devices.authorization.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.devices.authorization.post>[0]
      options?: Parameters<typeof client.account.devices.authorization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDevicesAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.devices.authorization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountDevicesAuthorization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.devices.authorization.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.devices.authorization.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.devices.authorization.post>[0]
          options?: Parameters<typeof client.account.devices.authorization.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountDevicesAuthorizationMutationOptions<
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

export function getAccountDevicesIdQueryKey(
  params: Parameters<typeof client.account.devices>[0],
  options?: Parameters<ReturnType<typeof client.account.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/devices/{id}', params, keyArgs] as const
}

export function getAccountDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.devices>[0],
  options?: Parameters<ReturnType<typeof client.account.devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountDevicesIdQueryKey>
  >({
    queryKey: getAccountDevicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountDevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountDevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountDevicesIdMutationKey() {
  return ['account', '/account/devices/{id}', 'DELETE'] as const
}

export function getDeleteAccountDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.devices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.devices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.devices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.devices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountDevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountDevicesIdNameMutationKey() {
  return ['account', '/account/devices/{id}/name', 'PUT'] as const
}

export function getPutAccountDevicesIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.devices>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.devices>['name']['put']>[0]
      options: Parameters<ReturnType<typeof client.account.devices>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountDevicesIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.devices(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountDevicesIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.devices>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.devices>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.devices>['name']['put']>[0]
          options: Parameters<ReturnType<typeof client.account.devices>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountDevicesIdNameMutationOptions<TError, TOnMutateResult>(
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

export function getAccountEntitlementsQueryKey(
  options?: Parameters<typeof client.account.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/entitlements', keyArgs] as const
}

export function getAccountEntitlementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.entitlements.get>>['error'], null>,
>(options?: Parameters<typeof client.account.entitlements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.entitlements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountEntitlementsQueryKey>
  >({
    queryKey: getAccountEntitlementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.entitlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountEntitlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.entitlements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountEntitlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountEntitlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.entitlements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountEntitlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountItemsIdVideosQueryKey(
  params: Parameters<typeof client.account.items>[0],
  options: Parameters<ReturnType<typeof client.account.items>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/items/{id}/videos', params, keyArgs] as const
}

export function getAccountItemsIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.items>[0],
  options: Parameters<ReturnType<typeof client.account.items>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountItemsIdVideosQueryKey>
  >({
    queryKey: getAccountItemsIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .items(params)
        .videos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountItemsIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.items>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountItemsIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.account.items>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountItemsIdVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountItemsIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.items>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.items>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountItemsIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.account.items>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountItemsIdVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountItemsIdVideosGuardedQueryKey(
  params: Parameters<typeof client.account.items>[0],
  options: Parameters<ReturnType<typeof client.account.items>['videos-guarded']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/items/{id}/videos-guarded', params, keyArgs] as const
}

export function getAccountItemsIdVideosGuardedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.items>[0],
  options: Parameters<ReturnType<typeof client.account.items>['videos-guarded']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountItemsIdVideosGuardedQueryKey>
  >({
    queryKey: getAccountItemsIdVideosGuardedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .items(params)
        ['videos-guarded'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountItemsIdVideosGuarded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.items>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountItemsIdVideosGuardedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.account.items>['videos-guarded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAccountItemsIdVideosGuardedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountItemsIdVideosGuarded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.items>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.items>['videos-guarded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountItemsIdVideosGuardedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.account.items>['videos-guarded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAccountItemsIdVideosGuardedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountNonceQueryKey(options?: Parameters<typeof client.account.nonce.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/nonce', keyArgs] as const
}

export function getAccountNonceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.nonce.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.nonce.get>>['error'], null>,
>(options?: Parameters<typeof client.account.nonce.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.nonce.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountNonceQueryKey>
  >({
    queryKey: getAccountNonceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.nonce.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountNonce<
  TData = Extract<Awaited<ReturnType<typeof client.account.nonce.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.nonce.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.nonce.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountNonceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.nonce.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountNonceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountNonce<
  TData = Extract<Awaited<ReturnType<typeof client.account.nonce.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.nonce.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.nonce.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountNonceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.nonce.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountNonceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountPasswordMutationKey() {
  return ['account', '/account/password', 'PUT'] as const
}

export function getPutAccountPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.password.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.password.put>[0]
      options?: Parameters<typeof client.account.password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.password.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.password.put>[0]
          options?: Parameters<typeof client.account.password.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountPinMutationKey() {
  return ['account', '/account/pin', 'PUT'] as const
}

export function getPutAccountPinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.pin.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.pin.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.pin.put>[0]
      options?: Parameters<typeof client.account.pin.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.pin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountPin<
  TError = Exclude<Awaited<ReturnType<typeof client.account.pin.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.pin.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.pin.put>[0]
          options?: Parameters<typeof client.account.pin.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountPinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountProfileQueryKey(
  options?: Parameters<typeof client.account.profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile', keyArgs] as const
}

export function getAccountProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.account.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileQueryKey>
  >({
    queryKey: getAccountProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfile<
  TData = Extract<Awaited<ReturnType<typeof client.account.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProfile<
  TData = Extract<Awaited<ReturnType<typeof client.account.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountProfileBookmarksQueryKey(
  options?: Parameters<typeof client.account.profile.bookmarks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/bookmarks', keyArgs] as const
}

export function getAccountProfileBookmarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>['error'], null>,
>(options?: Parameters<typeof client.account.profile.bookmarks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileBookmarksQueryKey>
  >({
    queryKey: getAccountProfileBookmarksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile.bookmarks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileBookmarks<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProfileBookmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProfileBookmarks<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.bookmarks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileBookmarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.bookmarks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProfileBookmarksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountProfileBookmarksListQueryKey(
  options?: Parameters<typeof client.account.profile.bookmarks.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/bookmarks/list', keyArgs] as const
}

export function getAccountProfileBookmarksListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.profile.bookmarks.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileBookmarksListQueryKey>
  >({
    queryKey: getAccountProfileBookmarksListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile.bookmarks.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileBookmarksList<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileBookmarksListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.bookmarks.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProfileBookmarksListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProfileBookmarksList<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.bookmarks.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileBookmarksListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.bookmarks.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProfileBookmarksListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountProfileBookmarksItemIdQueryKey(
  params: Parameters<typeof client.account.profile.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/bookmarks/{itemId}', params, keyArgs] as const
}

export function getAccountProfileBookmarksItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.bookmarks>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileBookmarksItemIdQueryKey>
  >({
    queryKey: getAccountProfileBookmarksItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile
        .bookmarks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileBookmarksItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.bookmarks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileBookmarksItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProfileBookmarksItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProfileBookmarksItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.bookmarks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileBookmarksItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProfileBookmarksItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountProfileBookmarksItemIdMutationKey() {
  return ['account', '/account/profile/bookmarks/{itemId}', 'PUT'] as const
}

export function getPutAccountProfileBookmarksItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.profile.bookmarks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountProfileBookmarksItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profile.bookmarks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountProfileBookmarksItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.profile.bookmarks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountProfileBookmarksItemIdMutationOptions<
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

export function getDeleteAccountProfileBookmarksItemIdMutationKey() {
  return ['account', '/account/profile/bookmarks/{itemId}', 'DELETE'] as const
}

export function getDeleteAccountProfileBookmarksItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.profile.bookmarks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountProfileBookmarksItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profile.bookmarks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountProfileBookmarksItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.profile.bookmarks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.bookmarks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.profile.bookmarks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountProfileBookmarksItemIdMutationOptions<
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

export function getAccountProfileContinueWatchingListQueryKey(
  options?: Parameters<(typeof client.account.profile)['continue-watching']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/continue-watching/list', keyArgs] as const
}

export function getAccountProfileContinueWatchingListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.account.profile)['continue-watching']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileContinueWatchingListQueryKey>
  >({
    queryKey: getAccountProfileContinueWatchingListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile['continue-watching'].list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileContinueWatchingList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileContinueWatchingListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account.profile)['continue-watching']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProfileContinueWatchingListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProfileContinueWatchingList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.profile)['continue-watching']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileContinueWatchingListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account.profile)['continue-watching']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProfileContinueWatchingListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountProfileItemsItemIdNextQueryKey(
  params: Parameters<typeof client.account.profile.items>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.items>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/items/{itemId}/next', params, keyArgs] as const
}

export function getAccountProfileItemsItemIdNextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.items>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.items>['next']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileItemsItemIdNextQueryKey>
  >({
    queryKey: getAccountProfileItemsItemIdNextQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile
        .items(params)
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileItemsItemIdNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileItemsItemIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.items>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProfileItemsItemIdNextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProfileItemsItemIdNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.items>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileItemsItemIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.items>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProfileItemsItemIdNextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountProfileRatingsQueryKey(
  options?: Parameters<typeof client.account.profile.ratings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/ratings', keyArgs] as const
}

export function getAccountProfileRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.ratings.get>>['error'], null>,
>(options?: Parameters<typeof client.account.profile.ratings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.profile.ratings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileRatingsQueryKey>
  >({
    queryKey: getAccountProfileRatingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile.ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileRatings<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.ratings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProfileRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProfileRatings<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.ratings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProfileRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountProfileRatingsListQueryKey(
  options?: Parameters<typeof client.account.profile.ratings.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/ratings/list', keyArgs] as const
}

export function getAccountProfileRatingsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.profile.ratings.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileRatingsListQueryKey>
  >({
    queryKey: getAccountProfileRatingsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile.ratings.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileRatingsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileRatingsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.ratings.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProfileRatingsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProfileRatingsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.ratings.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileRatingsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.ratings.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProfileRatingsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountProfileRatingsItemIdQueryKey(
  params: Parameters<typeof client.account.profile.ratings>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.ratings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/ratings/{itemId}', params, keyArgs] as const
}

export function getAccountProfileRatingsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.ratings>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.ratings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileRatingsItemIdQueryKey>
  >({
    queryKey: getAccountProfileRatingsItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile
        .ratings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileRatingsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.ratings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileRatingsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.ratings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProfileRatingsItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProfileRatingsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.ratings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileRatingsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.ratings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProfileRatingsItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountProfileRatingsItemIdMutationKey() {
  return ['account', '/account/profile/ratings/{itemId}', 'PUT'] as const
}

export function getPutAccountProfileRatingsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.profile.ratings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.profile.ratings>['put']>[0]
      options: Parameters<ReturnType<typeof client.account.profile.ratings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountProfileRatingsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profile.ratings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountProfileRatingsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.profile.ratings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.ratings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.profile.ratings>['put']>[0]
          options: Parameters<ReturnType<typeof client.account.profile.ratings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountProfileRatingsItemIdMutationOptions<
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

export function getAccountProfileWatchedQueryKey(
  options?: Parameters<typeof client.account.profile.watched.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/watched', keyArgs] as const
}

export function getAccountProfileWatchedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.watched.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.watched.get>>['error'], null>,
>(options?: Parameters<typeof client.account.profile.watched.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.profile.watched.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileWatchedQueryKey>
  >({
    queryKey: getAccountProfileWatchedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile.watched.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileWatched<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.watched.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.watched.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.watched.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileWatchedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.watched.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProfileWatchedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProfileWatched<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.watched.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.profile.watched.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.watched.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileWatchedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.watched.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProfileWatchedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountProfileWatchedMutationKey() {
  return ['account', '/account/profile/watched', 'DELETE'] as const
}

export function getDeleteAccountProfileWatchedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.watched.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.profile.watched.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.account.profile.watched.delete>[0]
      options?: Parameters<typeof client.account.profile.watched.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountProfileWatchedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profile.watched.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountProfileWatched<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.watched.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.watched.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.account.profile.watched.delete>[0]
          options?: Parameters<typeof client.account.profile.watched.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountProfileWatchedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountProfileWatchedListQueryKey(
  options?: Parameters<typeof client.account.profile.watched.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/watched/list', keyArgs] as const
}

export function getAccountProfileWatchedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.watched.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.watched.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.account.profile.watched.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.profile.watched.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileWatchedListQueryKey>
  >({
    queryKey: getAccountProfileWatchedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile.watched.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileWatchedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.watched.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.watched.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.watched.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileWatchedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.watched.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProfileWatchedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProfileWatchedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.profile.watched.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.profile.watched.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.profile.watched.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileWatchedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.profile.watched.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProfileWatchedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountProfileWatchedItemIdQueryKey(
  params: Parameters<typeof client.account.profile.watched>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.watched>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profile/watched/{itemId}', params, keyArgs] as const
}

export function getAccountProfileWatchedItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.watched>[0],
  options?: Parameters<ReturnType<typeof client.account.profile.watched>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfileWatchedItemIdQueryKey>
  >({
    queryKey: getAccountProfileWatchedItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.profile
        .watched(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfileWatchedItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.watched>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileWatchedItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountProfileWatchedItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountProfileWatchedItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profile.watched>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfileWatchedItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profile.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountProfileWatchedItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountProfileWatchedItemIdMutationKey() {
  return ['account', '/account/profile/watched/{itemId}', 'PUT'] as const
}

export function getPutAccountProfileWatchedItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.profile.watched>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.profile.watched>['put']>[0]
      options: Parameters<ReturnType<typeof client.account.profile.watched>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountProfileWatchedItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profile.watched(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountProfileWatchedItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.profile.watched>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profile.watched>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.profile.watched>['put']>[0]
          options: Parameters<ReturnType<typeof client.account.profile.watched>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountProfileWatchedItemIdMutationOptions<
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

export function getPostAccountProfilesMutationKey() {
  return ['account', '/account/profiles', 'POST'] as const
}

export function getPostAccountProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.profiles.post>[0]
      options?: Parameters<typeof client.account.profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.profiles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.profiles.post>[0]
          options?: Parameters<typeof client.account.profiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountProfilesIdQueryKey(
  params: Parameters<typeof client.account.profiles>[0],
  options?: Parameters<ReturnType<typeof client.account.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/profiles/{id}', params, keyArgs] as const
}

export function getAccountProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profiles>[0],
  options?: Parameters<ReturnType<typeof client.account.profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountProfilesIdQueryKey>
  >({
    queryKey: getAccountProfilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountProfilesIdMutationKey() {
  return ['account', '/account/profiles/{id}', 'DELETE'] as const
}

export function getDeleteAccountProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profiles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.profiles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.profiles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountProfilesIdMutationKey() {
  return ['account', '/account/profiles/{id}', 'PATCH'] as const
}

export function getPatchAccountProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.profiles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.profiles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.profiles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountProfilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountRequestEmailVerificationMutationKey() {
  return ['account', '/account/request-email-verification', 'POST'] as const
}

export function getPostAccountRequestEmailVerificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['request-email-verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['request-email-verification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.account)['request-email-verification']['post']>[0]
      options?: Parameters<(typeof client.account)['request-email-verification']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRequestEmailVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account['request-email-verification'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRequestEmailVerification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['request-email-verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account)['request-email-verification']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.account)['request-email-verification']['post']>[0]
          options?: Parameters<(typeof client.account)['request-email-verification']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountRequestEmailVerificationMutationOptions<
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

export function getPostAuthorizationMutationKey() {
  return ['authorization', '/authorization', 'POST'] as const
}

export function getPostAuthorizationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorization.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorization.post>[0]
      options?: Parameters<typeof client.authorization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorization<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.authorization.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.authorization.post>[0]
          options?: Parameters<typeof client.authorization.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthorizationMutationKey() {
  return ['authorization', '/authorization', 'DELETE'] as const
}

export function getDeleteAuthorizationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorization.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authorization.delete>[0]
      options?: Parameters<typeof client.authorization.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorization.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthorization<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.authorization.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.authorization.delete>[0]
          options?: Parameters<typeof client.authorization.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthorizationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizationDeviceMutationKey() {
  return ['authorization', '/authorization/device', 'POST'] as const
}

export function getPostAuthorizationDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.device.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorization.device.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorization.device.post>[0]
      options?: Parameters<typeof client.authorization.device.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizationDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorization.device.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizationDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.device.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.authorization.device.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.authorization.device.post>[0]
          options?: Parameters<typeof client.authorization.device.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizationDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizationDeviceCodeMutationKey() {
  return ['authorization', '/authorization/device/code', 'POST'] as const
}

export function getPostAuthorizationDeviceCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.authorization.device.code.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.authorization.device.code.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.authorization.device.code.post>[0]
      options?: Parameters<typeof client.authorization.device.code.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizationDeviceCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorization.device.code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizationDeviceCode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.authorization.device.code.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.authorization.device.code.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.authorization.device.code.post>[0]
          options?: Parameters<typeof client.authorization.device.code.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizationDeviceCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizationProfileMutationKey() {
  return ['authorization', '/authorization/profile', 'POST'] as const
}

export function getPostAuthorizationProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorization.profile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorization.profile.post>[0]
      options?: Parameters<typeof client.authorization.profile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizationProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorization.profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizationProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.authorization.profile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.authorization.profile.post>[0]
          options?: Parameters<typeof client.authorization.profile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizationProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizationRefreshMutationKey() {
  return ['authorization', '/authorization/refresh', 'POST'] as const
}

export function getPostAuthorizationRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorization.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorization.refresh.post>[0]
      options?: Parameters<typeof client.authorization.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizationRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorization.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizationRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.authorization.refresh.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.authorization.refresh.post>[0]
          options?: Parameters<typeof client.authorization.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizationRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizationSsoMutationKey() {
  return ['authorization', '/authorization/sso', 'POST'] as const
}

export function getPostAuthorizationSsoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.sso.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorization.sso.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorization.sso.post>[0]
      options?: Parameters<typeof client.authorization.sso.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizationSsoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorization.sso.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizationSso<
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.sso.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.authorization.sso.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.authorization.sso.post>[0]
          options?: Parameters<typeof client.authorization.sso.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizationSsoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBtPlanTokenQueryKey(
  params: Parameters<typeof client.bt.plan>[0],
  options?: Parameters<ReturnType<typeof client.bt.plan>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bt', '/bt/plan/{token}', params, keyArgs] as const
}

export function getBtPlanTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bt.plan>[0],
  options?: Parameters<ReturnType<typeof client.bt.plan>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBtPlanTokenQueryKey>
  >({
    queryKey: getBtPlanTokenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bt
        .plan(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBtPlanToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bt.plan>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBtPlanTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bt.plan>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBtPlanTokenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBtPlanToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bt.plan>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bt.plan>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBtPlanTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bt.plan>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBtPlanTokenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBtPlansQueryKey(options?: Parameters<typeof client.bt.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bt', '/bt/plans', keyArgs] as const
}

export function getBtPlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bt.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bt.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.bt.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bt.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBtPlansQueryKey>
  >({
    queryKey: getBtPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bt.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBtPlans<
  TData = Extract<Awaited<ReturnType<typeof client.bt.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bt.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bt.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBtPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bt.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBtPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBtPlans<
  TData = Extract<Awaited<ReturnType<typeof client.bt.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bt.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bt.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBtPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bt.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBtPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBtTokenAssignMutationKey() {
  return ['bt', '/bt/token/assign', 'POST'] as const
}

export function getPostBtTokenAssignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bt.token.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bt.token.assign.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bt.token.assign.post>[0]
      options?: Parameters<typeof client.bt.token.assign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBtTokenAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bt.token.assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBtTokenAssign<
  TError = Exclude<Awaited<ReturnType<typeof client.bt.token.assign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bt.token.assign.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bt.token.assign.post>[0]
          options?: Parameters<typeof client.bt.token.assign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBtTokenAssignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBtTokenValidateQueryKey(
  options: Parameters<typeof client.bt.token.validate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bt', '/bt/token/validate', keyArgs] as const
}

export function getBtTokenValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bt.token.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bt.token.validate.get>>['error'], null>,
>(options: Parameters<typeof client.bt.token.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bt.token.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBtTokenValidateQueryKey>
  >({
    queryKey: getBtTokenValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bt.token.validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBtTokenValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.bt.token.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bt.token.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bt.token.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBtTokenValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bt.token.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBtTokenValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBtTokenValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.bt.token.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bt.token.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bt.token.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBtTokenValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bt.token.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBtTokenValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCheckSubscriptionIdQueryKey(
  params: Parameters<(typeof client)['check-subscription']>[0],
) {
  return ['check-subscription', '/check-subscription/{id}', params] as const
}

export function getCheckSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['check-subscription']>[0],
  options?: Parameters<ReturnType<(typeof client)['check-subscription']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckSubscriptionIdQueryKey>
  >({
    queryKey: getCheckSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['check-subscription'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCheckSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['check-subscription']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCheckSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['check-subscription']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCheckSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCheckSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['check-subscription']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['check-subscription']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCheckSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['check-subscription']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCheckSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConfigQueryKey(options?: Parameters<typeof client.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config', keyArgs] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEeBtEligibilityQueryKey(
  options?: Parameters<(typeof client)['ee-bt']['eligibility']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ee-bt', '/ee-bt/eligibility', keyArgs] as const
}

export function getEeBtEligibilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['ee-bt']['eligibility']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEeBtEligibilityQueryKey>
  >({
    queryKey: getEeBtEligibilityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ee-bt'].eligibility.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEeBtEligibility<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEeBtEligibilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ee-bt']['eligibility']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEeBtEligibilityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEeBtEligibility<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ee-bt']['eligibility']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEeBtEligibilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ee-bt']['eligibility']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEeBtEligibilityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEeMsisdnMutationKey() {
  return ['ee', '/ee/msisdn', 'POST'] as const
}

export function getPostEeMsisdnMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.msisdn.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ee.msisdn.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ee.msisdn.post>[0]
      options?: Parameters<typeof client.ee.msisdn.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEeMsisdnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ee.msisdn.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEeMsisdn<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.msisdn.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ee.msisdn.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ee.msisdn.post>[0]
          options?: Parameters<typeof client.ee.msisdn.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEeMsisdnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEeOffersMutationKey() {
  return ['ee', '/ee/offers', 'POST'] as const
}

export function getPostEeOffersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.offers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ee.offers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ee.offers.post>[0]
      options?: Parameters<typeof client.ee.offers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEeOffersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ee.offers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEeOffers<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.offers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ee.offers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ee.offers.post>[0]
          options?: Parameters<typeof client.ee.offers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEeOffersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutEePinMutationKey() {
  return ['ee', '/ee/pin', 'PUT'] as const
}

export function getPutEePinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.pin.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ee.pin.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ee.pin.put>[0]
      options?: Parameters<typeof client.ee.pin.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEePinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ee.pin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEePin<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.pin.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ee.pin.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ee.pin.put>[0]
          options?: Parameters<typeof client.ee.pin.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEePinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEePinMutationKey() {
  return ['ee', '/ee/pin', 'POST'] as const
}

export function getPostEePinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.pin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ee.pin.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ee.pin.post>[0]
      options?: Parameters<typeof client.ee.pin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEePinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ee.pin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEePin<
  TError = Exclude<Awaited<ReturnType<typeof client.ee.pin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ee.pin.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ee.pin.post>[0]
          options?: Parameters<typeof client.ee.pin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEePinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEePlansQueryKey(options?: Parameters<typeof client.ee.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ee', '/ee/plans', keyArgs] as const
}

export function getEePlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ee.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ee.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.ee.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ee.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEePlansQueryKey>
  >({
    queryKey: getEePlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ee.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEePlans<
  TData = Extract<Awaited<ReturnType<typeof client.ee.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ee.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ee.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEePlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ee.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEePlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEePlans<
  TData = Extract<Awaited<ReturnType<typeof client.ee.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ee.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ee.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEePlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ee.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEePlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEePlansIdQueryKey(
  params: Parameters<typeof client.ee.plans>[0],
  options?: Parameters<ReturnType<typeof client.ee.plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ee', '/ee/plans/{id}', params, keyArgs] as const
}

export function getEePlansIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ee.plans>[0],
  options?: Parameters<ReturnType<typeof client.ee.plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEePlansIdQueryKey>
  >({
    queryKey: getEePlansIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ee
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ee.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEePlansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ee.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEePlansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ee.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ee.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEePlansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ee.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEePlansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEeTokenCreateQueryKey() {
  return ['ee', '/ee/token/create'] as const
}

export function getEeTokenCreateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ee.token.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ee.token.create.get>>['error'], null>,
>(options?: Parameters<typeof client.ee.token.create.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ee.token.create.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEeTokenCreateQueryKey>
  >({
    queryKey: getEeTokenCreateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ee.token.create.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEeTokenCreate<
  TData = Extract<Awaited<ReturnType<typeof client.ee.token.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ee.token.create.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ee.token.create.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEeTokenCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ee.token.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEeTokenCreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEeTokenCreate<
  TData = Extract<Awaited<ReturnType<typeof client.ee.token.create.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ee.token.create.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ee.token.create.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEeTokenCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ee.token.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEeTokenCreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemsIdQueryKey(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items/{id}', params, keyArgs] as const
}

export function getItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsIdQueryKey>
  >({
    queryKey: getItemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemsIdChildrenQueryKey(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['children']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items/{id}/children', params, keyArgs] as const
}

export function getItemsIdChildrenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['children']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsIdChildrenQueryKey>
  >({
    queryKey: getItemsIdChildrenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)
        .children.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemsIdChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsIdChildrenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsIdChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsIdChildrenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemsIdRelatedQueryKey(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items/{id}/related', params, keyArgs] as const
}

export function getItemsIdRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsIdRelatedQueryKey>
  >({
    queryKey: getItemsIdRelatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemsIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemsIdVideosQueryKey(
  params: Parameters<typeof client.items>[0],
  options: Parameters<ReturnType<typeof client.items>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items/{id}/videos', params, keyArgs] as const
}

export function getItemsIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options: Parameters<ReturnType<typeof client.items>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsIdVideosQueryKey>
  >({
    queryKey: getItemsIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)
        .videos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemsIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.items>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getItemsIdVideosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.items>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getItemsIdVideosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemsItemIdNextQueryKey(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items/{itemId}/next', params, keyArgs] as const
}

export function getItemsItemIdNextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['next']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsItemIdNextQueryKey>
  >({
    queryKey: getItemsItemIdNextQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemsItemIdNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsItemIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsItemIdNextQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsItemIdNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsItemIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsItemIdNextQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostItvBillinghistoryPlatformMutationKey() {
  return ['itv', '/itv/billinghistory/{platform}', 'POST'] as const
}

export function getPostItvBillinghistoryPlatformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.billinghistory>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.billinghistory>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.billinghistory>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.billinghistory>['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.billinghistory>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvBillinghistoryPlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.billinghistory(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvBillinghistoryPlatform<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.billinghistory>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.billinghistory>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.billinghistory>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.billinghistory>['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.billinghistory>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvBillinghistoryPlatformMutationOptions<TError, TOnMutateResult>(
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

export function getPutItvCardsPlatformMutationKey() {
  return ['itv', '/itv/cards/{platform}', 'PUT'] as const
}

export function getPutItvCardsPlatformMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.cards>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.cards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.itv.cards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItvCardsPlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.cards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutItvCardsPlatform<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.cards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.cards>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.cards>['put']>[0]
          options?: Parameters<ReturnType<typeof client.itv.cards>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItvCardsPlatformMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostItvCardsPlatformMutationKey() {
  return ['itv', '/itv/cards/{platform}', 'POST'] as const
}

export function getPostItvCardsPlatformMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.cards>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.cards>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.cards>['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.cards>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvCardsPlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.cards(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvCardsPlatform<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.cards>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.cards>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.cards>['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.cards>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvCardsPlatformMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostItvChangeemailMutationKey() {
  return ['itv', '/itv/changeemail', 'POST'] as const
}

export function getPostItvChangeemailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.changeemail.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.itv.changeemail.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.itv.changeemail.post>[0]
      options?: Parameters<typeof client.itv.changeemail.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvChangeemailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.changeemail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvChangeemail<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.changeemail.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.itv.changeemail.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.itv.changeemail.post>[0]
          options?: Parameters<typeof client.itv.changeemail.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvChangeemailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostItvChangemarketingMutationKey() {
  return ['itv', '/itv/changemarketing', 'POST'] as const
}

export function getPostItvChangemarketingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.changemarketing.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.itv.changemarketing.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.itv.changemarketing.post>[0]
      options?: Parameters<typeof client.itv.changemarketing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvChangemarketingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.changemarketing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvChangemarketing<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.changemarketing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.changemarketing.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.itv.changemarketing.post>[0]
          options?: Parameters<typeof client.itv.changemarketing.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvChangemarketingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostItvDeleteaccountMutationKey() {
  return ['itv', '/itv/deleteaccount', 'POST'] as const
}

export function getPostItvDeleteaccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.deleteaccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.itv.deleteaccount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.itv.deleteaccount.post>[0]
      options?: Parameters<typeof client.itv.deleteaccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvDeleteaccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.deleteaccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvDeleteaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.deleteaccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.itv.deleteaccount.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.itv.deleteaccount.post>[0]
          options?: Parameters<typeof client.itv.deleteaccount.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvDeleteaccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItvEntitlementsCurrentQueryKey(
  options?: Parameters<typeof client.itv.entitlements.current.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/entitlements/current', keyArgs] as const
}

export function getItvEntitlementsCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.entitlements.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.entitlements.current.get>>['error'], null>,
>(options?: Parameters<typeof client.itv.entitlements.current.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.itv.entitlements.current.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvEntitlementsCurrentQueryKey>
  >({
    queryKey: getItvEntitlementsCurrentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.entitlements.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvEntitlementsCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.entitlements.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.entitlements.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.entitlements.current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvEntitlementsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.entitlements.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvEntitlementsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvEntitlementsCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.entitlements.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.entitlements.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.entitlements.current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvEntitlementsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.entitlements.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvEntitlementsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItvEntitlementsHistoryQueryKey(
  options?: Parameters<typeof client.itv.entitlements.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/entitlements/history', keyArgs] as const
}

export function getItvEntitlementsHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.entitlements.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.entitlements.history.get>>['error'], null>,
>(options?: Parameters<typeof client.itv.entitlements.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.itv.entitlements.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvEntitlementsHistoryQueryKey>
  >({
    queryKey: getItvEntitlementsHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.entitlements.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvEntitlementsHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.entitlements.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.entitlements.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.entitlements.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvEntitlementsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.entitlements.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvEntitlementsHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvEntitlementsHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.entitlements.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.entitlements.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.entitlements.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvEntitlementsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.entitlements.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvEntitlementsHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItvFeatureFlagFeatureQueryKey(
  params: Parameters<typeof client.itv.featureFlag>[0],
  options?: Parameters<ReturnType<typeof client.itv.featureFlag>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/featureFlag/{feature}', params, keyArgs] as const
}

export function getItvFeatureFlagFeatureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.featureFlag>[0],
  options?: Parameters<ReturnType<typeof client.itv.featureFlag>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvFeatureFlagFeatureQueryKey>
  >({
    queryKey: getItvFeatureFlagFeatureQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv
        .featureFlag(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItvFeatureFlagFeature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.featureFlag>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvFeatureFlagFeatureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.featureFlag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItvFeatureFlagFeatureQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItvFeatureFlagFeature<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.featureFlag>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.featureFlag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvFeatureFlagFeatureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.featureFlag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItvFeatureFlagFeatureQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostItvGooglepaySubscriptionMutationKey() {
  return ['itv', '/itv/googlepay/subscription', 'POST'] as const
}

export function getPostItvGooglepaySubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.googlepay.subscription.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.itv.googlepay.subscription.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.itv.googlepay.subscription.post>[0]
      options?: Parameters<typeof client.itv.googlepay.subscription.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvGooglepaySubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.googlepay.subscription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvGooglepaySubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.googlepay.subscription.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.googlepay.subscription.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.itv.googlepay.subscription.post>[0]
          options?: Parameters<typeof client.itv.googlepay.subscription.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvGooglepaySubscriptionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItvHadEntitlementsQueryKey(
  options?: Parameters<typeof client.itv.had.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/had/entitlements', keyArgs] as const
}

export function getItvHadEntitlementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.had.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.had.entitlements.get>>['error'], null>,
>(options?: Parameters<typeof client.itv.had.entitlements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.itv.had.entitlements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItvHadEntitlementsQueryKey>
  >({
    queryKey: getItvHadEntitlementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.had.entitlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvHadEntitlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.had.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.had.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.had.entitlements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvHadEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.had.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvHadEntitlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvHadEntitlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.had.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.had.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.had.entitlements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvHadEntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.had.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvHadEntitlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostItvItemsClipsMutationKey() {
  return ['itv', '/itv/items/clips', 'POST'] as const
}

export function getPostItvItemsClipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.items.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.itv.items.clips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.itv.items.clips.post>[0]
      options?: Parameters<typeof client.itv.items.clips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvItemsClipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.items.clips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvItemsClips<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.items.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.itv.items.clips.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.itv.items.clips.post>[0]
          options?: Parameters<typeof client.itv.items.clips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvItemsClipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostItvItemsDownloadableMutationKey() {
  return ['itv', '/itv/items/downloadable', 'POST'] as const
}

export function getPostItvItemsDownloadableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.items.downloadable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.itv.items.downloadable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.itv.items.downloadable.post>[0]
      options?: Parameters<typeof client.itv.items.downloadable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvItemsDownloadableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.items.downloadable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvItemsDownloadable<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.items.downloadable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.items.downloadable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.itv.items.downloadable.post>[0]
          options?: Parameters<typeof client.itv.items.downloadable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvItemsDownloadableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItvItemsummaryExternalIdQueryKey(
  params: Parameters<typeof client.itv.itemsummary>[0],
) {
  return ['itv', '/itv/itemsummary/{externalId}', params] as const
}

export function getItvItemsummaryExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.itemsummary>[0],
  options?: Parameters<ReturnType<typeof client.itv.itemsummary>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvItemsummaryExternalIdQueryKey>
  >({
    queryKey: getItvItemsummaryExternalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv
        .itemsummary(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItvItemsummaryExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.itemsummary>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvItemsummaryExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.itemsummary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItvItemsummaryExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItvItemsummaryExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.itemsummary>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.itemsummary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvItemsummaryExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.itemsummary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItvItemsummaryExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getItvPageQueryKey(options: Parameters<typeof client.itv.page.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/page', keyArgs] as const
}

export function getItvPageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.itv.page.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.page.get>>['error'], null>,
>(options: Parameters<typeof client.itv.page.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.itv.page.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItvPageQueryKey>
  >({
    queryKey: getItvPageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.page.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvPage<
  TData = Extract<Awaited<ReturnType<typeof client.itv.page.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.page.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.itv.page.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItvPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.itv.page.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getItvPageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvPage<
  TData = Extract<Awaited<ReturnType<typeof client.itv.page.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.page.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.itv.page.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItvPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.itv.page.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getItvPageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostItvPinauthorizationMutationKey() {
  return ['itv', '/itv/pinauthorization', 'POST'] as const
}

export function getPostItvPinauthorizationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.pinauthorization.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.itv.pinauthorization.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.itv.pinauthorization.post>[0]
      options?: Parameters<typeof client.itv.pinauthorization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvPinauthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.pinauthorization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvPinauthorization<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.pinauthorization.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.pinauthorization.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.itv.pinauthorization.post>[0]
          options?: Parameters<typeof client.itv.pinauthorization.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvPinauthorizationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostItvPlanPlatformMutationKey() {
  return ['itv', '/itv/plan/{platform}', 'POST'] as const
}

export function getPostItvPlanPlatformMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.plan>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.plan>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.plan>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.plan>['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.plan>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvPlanPlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.plan(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvPlanPlatform<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.plan>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.plan>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.plan>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.plan>['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.plan>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvPlanPlatformMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItvPlansPlatformQueryKey(
  params: Parameters<typeof client.itv.plans>[0],
  options?: Parameters<ReturnType<typeof client.itv.plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/plans/{platform}', params, keyArgs] as const
}

export function getItvPlansPlatformQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.itv.plans>[0],
  options?: Parameters<ReturnType<typeof client.itv.plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvPlansPlatformQueryKey>
  >({
    queryKey: getItvPlansPlatformQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItvPlansPlatform<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.itv.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvPlansPlatformQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvPlansPlatformQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvPlansPlatform<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.itv.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvPlansPlatformQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvPlansPlatformQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItvProfileQueryKey(options?: Parameters<typeof client.itv.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/profile', keyArgs] as const
}

export function getItvProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.itv.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.itv.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.itv.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItvProfileQueryKey>
  >({
    queryKey: getItvProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvProfile<
  TData = Extract<Awaited<ReturnType<typeof client.itv.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.itv.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItvProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvProfile<
  TData = Extract<Awaited<ReturnType<typeof client.itv.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.itv.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItvProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutItvProfileMutationKey() {
  return ['itv', '/itv/profile', 'PUT'] as const
}

export function getPutItvProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.itv.profile.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.itv.profile.put>[0]
      options?: Parameters<typeof client.itv.profile.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItvProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutItvProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.itv.profile.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.itv.profile.put>[0]
          options?: Parameters<typeof client.itv.profile.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItvProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItvProfileRecommendationListQueryKey(
  options?: Parameters<typeof client.itv.profile.recommendation.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/profile/recommendation/list', keyArgs] as const
}

export function getItvProfileRecommendationListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.itv.profile.recommendation.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvProfileRecommendationListQueryKey>
  >({
    queryKey: getItvProfileRecommendationListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.profile.recommendation.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvProfileRecommendationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvProfileRecommendationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.profile.recommendation.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItvProfileRecommendationListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItvProfileRecommendationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.profile.recommendation.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvProfileRecommendationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.profile.recommendation.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItvProfileRecommendationListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostItvProfiletokenMutationKey() {
  return ['itv', '/itv/profiletoken', 'POST'] as const
}

export function getPostItvProfiletokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.profiletoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.itv.profiletoken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.itv.profiletoken.post>[0]
      options?: Parameters<typeof client.itv.profiletoken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvProfiletokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.profiletoken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvProfiletoken<
  TError = Exclude<Awaited<ReturnType<typeof client.itv.profiletoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.itv.profiletoken.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.itv.profiletoken.post>[0]
          options?: Parameters<typeof client.itv.profiletoken.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvProfiletokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItvPurchasePlatformQueryKey(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: Parameters<ReturnType<typeof client.itv.purchase>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/purchase/{platform}', params, keyArgs] as const
}

export function getItvPurchasePlatformQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: Parameters<ReturnType<typeof client.itv.purchase>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvPurchasePlatformQueryKey>
  >({
    queryKey: getItvPurchasePlatformQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv
        .purchase(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItvPurchasePlatform<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvPurchasePlatformQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.purchase>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItvPurchasePlatformQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItvPurchasePlatform<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvPurchasePlatformQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.purchase>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItvPurchasePlatformQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostItvPurchasePlatformMutationKey() {
  return ['itv', '/itv/purchase/{platform}', 'POST'] as const
}

export function getPostItvPurchasePlatformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.purchase>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.purchase>['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.purchase>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvPurchasePlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.purchase(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvPurchasePlatform<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.purchase>['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.purchase>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvPurchasePlatformMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteItvPurchasePlatformMutationKey() {
  return ['itv', '/itv/purchase/{platform}', 'DELETE'] as const
}

export function getDeleteItvPurchasePlatformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.purchase>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.purchase>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.itv.purchase>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItvPurchasePlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.purchase(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItvPurchasePlatform<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.purchase>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.itv.purchase>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItvPurchasePlatformMutationOptions<TError, TOnMutateResult>(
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

export function getPostItvPurchasePlatformStrongMutationKey() {
  return ['itv', '/itv/purchase/{platform}/strong', 'POST'] as const
}

export function getPostItvPurchasePlatformStrongMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['strong']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.purchase>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['strong']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.purchase>['strong']['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.purchase>['strong']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvPurchasePlatformStrongMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.purchase(params).strong.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvPurchasePlatformStrong<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['strong']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['strong']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.purchase>['strong']['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.purchase>['strong']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvPurchasePlatformStrongMutationOptions<TError, TOnMutateResult>(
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

export function getPostItvPurchasePlatformWithofferMutationKey() {
  return ['itv', '/itv/purchase/{platform}/withoffer', 'POST'] as const
}

export function getPostItvPurchasePlatformWithofferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['withoffer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.purchase>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['withoffer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.purchase>['withoffer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.purchase>['withoffer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvPurchasePlatformWithofferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.purchase(params).withoffer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvPurchasePlatformWithoffer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['withoffer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.purchase>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.purchase>['withoffer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.purchase>['withoffer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.purchase>['withoffer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvPurchasePlatformWithofferMutationOptions<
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

export function getPostItvResubscribePlatformMutationKey() {
  return ['itv', '/itv/resubscribe/{platform}', 'POST'] as const
}

export function getPostItvResubscribePlatformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.resubscribe>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.resubscribe>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.resubscribe>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.itv.resubscribe>['post']>[0]
      options: Parameters<ReturnType<typeof client.itv.resubscribe>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvResubscribePlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.resubscribe(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvResubscribePlatform<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.resubscribe>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.resubscribe>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.resubscribe>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.itv.resubscribe>['post']>[0]
          options: Parameters<ReturnType<typeof client.itv.resubscribe>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvResubscribePlatformMutationOptions<TError, TOnMutateResult>(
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

export function getItvRokuPlansQueryKey(options?: Parameters<typeof client.itv.roku.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/roku/plans', keyArgs] as const
}

export function getItvRokuPlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.itv.roku.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.roku.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.itv.roku.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.itv.roku.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItvRokuPlansQueryKey>
  >({
    queryKey: getItvRokuPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.roku.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvRokuPlans<
  TData = Extract<Awaited<ReturnType<typeof client.itv.roku.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.roku.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.itv.roku.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItvRokuPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.roku.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvRokuPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvRokuPlans<
  TData = Extract<Awaited<ReturnType<typeof client.itv.roku.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.roku.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.itv.roku.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItvRokuPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.roku.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvRokuPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostItvRokuTransactionTransactionidMutationKey() {
  return ['itv', '/itv/roku/transaction/{transactionid}', 'POST'] as const
}

export function getPostItvRokuTransactionTransactionidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.roku.transaction>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.roku.transaction>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.roku.transaction>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.roku.transaction>['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.roku.transaction>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvRokuTransactionTransactionidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.roku.transaction(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvRokuTransactionTransactionid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.roku.transaction>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.roku.transaction>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.roku.transaction>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.roku.transaction>['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.roku.transaction>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvRokuTransactionTransactionidMutationOptions<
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

export function getItvSaveOfferQueryKey(
  options?: Parameters<(typeof client.itv)['save-offer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/save-offer', keyArgs] as const
}

export function getItvSaveOfferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.itv)['save-offer']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItvSaveOfferQueryKey>
  >({
    queryKey: getItvSaveOfferQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv['save-offer'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvSaveOffer<
  TData = Extract<
    Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSaveOfferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.itv)['save-offer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvSaveOfferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvSaveOffer<
  TData = Extract<
    Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.itv)['save-offer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSaveOfferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.itv)['save-offer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvSaveOfferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostItvSaveOfferMutationKey() {
  return ['itv', '/itv/save-offer', 'POST'] as const
}

export function getPostItvSaveOfferMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.itv)['save-offer']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.itv)['save-offer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.itv)['save-offer']['post']>[0]
      options?: Parameters<(typeof client.itv)['save-offer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvSaveOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv['save-offer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvSaveOffer<
  TError = Exclude<Awaited<ReturnType<(typeof client.itv)['save-offer']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.itv)['save-offer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.itv)['save-offer']['post']>[0]
          options?: Parameters<(typeof client.itv)['save-offer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvSaveOfferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItvSubscriptionFullpricerenewalQueryKey(
  options?: Parameters<typeof client.itv.subscription.fullpricerenewal.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/subscription/fullpricerenewal', keyArgs] as const
}

export function getItvSubscriptionFullpricerenewalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.itv.subscription.fullpricerenewal.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvSubscriptionFullpricerenewalQueryKey>
  >({
    queryKey: getItvSubscriptionFullpricerenewalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.subscription.fullpricerenewal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvSubscriptionFullpricerenewal<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSubscriptionFullpricerenewalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.subscription.fullpricerenewal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItvSubscriptionFullpricerenewalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItvSubscriptionFullpricerenewal<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.subscription.fullpricerenewal.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSubscriptionFullpricerenewalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.subscription.fullpricerenewal.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItvSubscriptionFullpricerenewalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getItvSubscriptionStatusPlatformQueryKey(
  params: Parameters<typeof client.itv.subscription.status>[0],
  options?: Parameters<ReturnType<typeof client.itv.subscription.status>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/subscription/status/{platform}', params, keyArgs] as const
}

export function getItvSubscriptionStatusPlatformQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.subscription.status>[0],
  options?: Parameters<ReturnType<typeof client.itv.subscription.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvSubscriptionStatusPlatformQueryKey>
  >({
    queryKey: getItvSubscriptionStatusPlatformQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.subscription
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItvSubscriptionStatusPlatform<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.subscription.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSubscriptionStatusPlatformQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.subscription.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItvSubscriptionStatusPlatformQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItvSubscriptionStatusPlatform<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.subscription.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.subscription.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSubscriptionStatusPlatformQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.itv.subscription.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItvSubscriptionStatusPlatformQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getItvSubscriptionstateQueryKey(
  options?: Parameters<typeof client.itv.subscriptionstate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/subscriptionstate', keyArgs] as const
}

export function getItvSubscriptionstateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>['error'], null>,
>(options?: Parameters<typeof client.itv.subscriptionstate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItvSubscriptionstateQueryKey>
  >({
    queryKey: getItvSubscriptionstateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.subscriptionstate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvSubscriptionstate<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSubscriptionstateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.subscriptionstate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvSubscriptionstateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvSubscriptionstate<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.subscriptionstate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvSubscriptionstateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.subscriptionstate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvSubscriptionstateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItvUpcominginvoiceQueryKey(
  options?: Parameters<typeof client.itv.upcominginvoice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/upcominginvoice', keyArgs] as const
}

export function getItvUpcominginvoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>['error'], null>,
>(options?: Parameters<typeof client.itv.upcominginvoice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItvUpcominginvoiceQueryKey>
  >({
    queryKey: getItvUpcominginvoiceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv.upcominginvoice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItvUpcominginvoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvUpcominginvoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.upcominginvoice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItvUpcominginvoiceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItvUpcominginvoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.itv.upcominginvoice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvUpcominginvoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.itv.upcominginvoice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItvUpcominginvoiceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutItvUpdateIntentStrongPlatformMutationKey() {
  return ['itv', '/itv/updateIntent/strong/{platform}', 'PUT'] as const
}

export function getPutItvUpdateIntentStrongPlatformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.updateIntent.strong>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.updateIntent.strong>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.updateIntent.strong>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.updateIntent.strong>['put']>[0]
      options?: Parameters<ReturnType<typeof client.itv.updateIntent.strong>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItvUpdateIntentStrongPlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.updateIntent.strong(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutItvUpdateIntentStrongPlatform<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.updateIntent.strong>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.updateIntent.strong>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.updateIntent.strong>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.updateIntent.strong>['put']>[0]
          options?: Parameters<ReturnType<typeof client.itv.updateIntent.strong>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItvUpdateIntentStrongPlatformMutationOptions<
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

export function getPutItvUpdatePaymentStrongPlatformMutationKey() {
  return ['itv', '/itv/updatePayment/strong/{platform}', 'PUT'] as const
}

export function getPutItvUpdatePaymentStrongPlatformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.updatePayment.strong>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.updatePayment.strong>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.updatePayment.strong>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.updatePayment.strong>['put']>[0]
      options?: Parameters<ReturnType<typeof client.itv.updatePayment.strong>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItvUpdatePaymentStrongPlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.updatePayment.strong(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutItvUpdatePaymentStrongPlatform<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.updatePayment.strong>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.updatePayment.strong>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.updatePayment.strong>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.updatePayment.strong>['put']>[0]
          options?: Parameters<ReturnType<typeof client.itv.updatePayment.strong>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItvUpdatePaymentStrongPlatformMutationOptions<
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

export function getItvVoucherPlanIdVoucherIdQueryKey(
  params: Parameters<typeof client.itv.voucher>[0],
  params2: Parameters<ReturnType<typeof client.itv.voucher>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['itv', '/itv/voucher/{planId}/{voucherId}', params, params2, keyArgs] as const
}

export function getItvVoucherPlanIdVoucherIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.voucher>[0],
  params2: Parameters<ReturnType<typeof client.itv.voucher>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItvVoucherPlanIdVoucherIdQueryKey>
  >({
    queryKey: getItvVoucherPlanIdVoucherIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.itv
        .voucher(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItvVoucherPlanIdVoucherId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.voucher>[0],
  params2: Parameters<ReturnType<typeof client.itv.voucher>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvVoucherPlanIdVoucherIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItvVoucherPlanIdVoucherIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItvVoucherPlanIdVoucherId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.itv.voucher>[0],
  params2: Parameters<ReturnType<typeof client.itv.voucher>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItvVoucherPlanIdVoucherIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.itv.voucher>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItvVoucherPlanIdVoucherIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostItvVoucherPlatformMutationKey() {
  return ['itv', '/itv/voucher/{platform}', 'POST'] as const
}

export function getPostItvVoucherPlatformMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.voucher>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.itv.voucher>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.itv.voucher>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.itv.voucher>['post']>[0]
      options?: Parameters<ReturnType<typeof client.itv.voucher>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItvVoucherPlatformMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.itv.voucher(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItvVoucherPlatform<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.itv.voucher>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.itv.voucher>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.itv.voucher>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.itv.voucher>['post']>[0]
          options?: Parameters<ReturnType<typeof client.itv.voucher>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItvVoucherPlatformMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsQueryKey(options: Parameters<typeof client.lists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists', keyArgs] as const
}

export function getListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(options: Parameters<typeof client.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsQueryKey>
  >({
    queryKey: getListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListsIdQueryKey(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/{id}', params, keyArgs] as const
}

export function getListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdQueryKey>
  >({
    queryKey: getListsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPageQueryKey(options: Parameters<typeof client.page.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['page', '/page', keyArgs] as const
}

export function getPageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.page.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.page.get>>['error'], null>,
>(options: Parameters<typeof client.page.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.page.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPageQueryKey>
  >({
    queryKey: getPageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.page.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePage<
  TData = Extract<Awaited<ReturnType<typeof client.page.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.page.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.page.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.page.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePage<
  TData = Extract<Awaited<ReturnType<typeof client.page.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.page.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.page.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.page.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlansIdQueryKey(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{id}', params, keyArgs] as const
}

export function getPlansIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlansIdQueryKey>
  >({
    queryKey: getPlansIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRegisterMutationKey() {
  return ['register', '/register', 'POST'] as const
}

export function getPostRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.register.post>[0]
      options?: Parameters<typeof client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.register.post>[0]
          options?: Parameters<typeof client.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRequestPasswordResetMutationKey() {
  return ['request-password-reset', '/request-password-reset', 'POST'] as const
}

export function getPostRequestPasswordResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['request-password-reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['request-password-reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['request-password-reset']['post']>[0]
      options?: Parameters<(typeof client)['request-password-reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['request-password-reset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequestPasswordReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['request-password-reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['request-password-reset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['request-password-reset']['post']>[0]
          options?: Parameters<(typeof client)['request-password-reset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestPasswordResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResetPasswordMutationKey() {
  return ['reset-password', '/reset-password', 'POST'] as const
}

export function getPostResetPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['reset-password']['post']>[0]
      options?: Parameters<(typeof client)['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResetPassword<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['reset-password']['post']>[0]
          options?: Parameters<(typeof client)['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSamsungPreviewQueryKey() {
  return ['samsung-preview', '/samsung-preview'] as const
}

export function getSamsungPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['samsung-preview']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSamsungPreviewQueryKey>
  >({
    queryKey: getSamsungPreviewQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['samsung-preview'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSamsungPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSamsungPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['samsung-preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSamsungPreviewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSamsungPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['samsung-preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSamsungPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['samsung-preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSamsungPreviewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchedulesQueryKey(options: Parameters<typeof client.schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules', keyArgs] as const
}

export function getSchedulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(options: Parameters<typeof client.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesQueryKey>
  >({
    queryKey: getSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedules<
  TData = Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVerifyEmailMutationKey() {
  return ['verify-email', '/verify-email', 'POST'] as const
}

export function getPostVerifyEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['verify-email']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['verify-email']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['verify-email']['post']>[0]
      options?: Parameters<(typeof client)['verify-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['verify-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerifyEmail<
  TError = Exclude<Awaited<ReturnType<(typeof client)['verify-email']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['verify-email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['verify-email']['post']>[0]
          options?: Parameters<(typeof client)['verify-email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerifyEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
