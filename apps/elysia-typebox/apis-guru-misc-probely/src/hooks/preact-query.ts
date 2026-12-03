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

export function getAuthKey() {
  return ['auth'] as const
}

export function getBillingKey() {
  return ['billing'] as const
}

export function getCheckKey() {
  return ['check'] as const
}

export function getEnterpriseKey() {
  return ['enterprise'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFrameworksKey() {
  return ['frameworks'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getProfileKey() {
  return ['profile'] as const
}

export function getResetKey() {
  return ['reset'] as const
}

export function getSetpasswordKey() {
  return ['setpassword'] as const
}

export function getTargetActionsKey() {
  return ['target-actions'] as const
}

export function getTargetsKey() {
  return ['targets'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVulnerabilityDefinitionsKey() {
  return ['vulnerability_definitions'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getAccountIndexQueryKey() {
  return ['account', '/account/'] as const
}

export function getAccountIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIndexQueryKey>
  >({
    queryKey: getAccountIndexQueryKey(),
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

export function useAccountIndex<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountIndex<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthObtainIndexMutationKey() {
  return ['auth', '/auth/obtain/', 'POST'] as const
}

export function getPostAuthObtainIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.obtain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.obtain.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.obtain.post>[0]
      options?: Parameters<typeof client.auth.obtain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthObtainIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.obtain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthObtainIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.obtain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.obtain.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.obtain.post>[0]
          options?: Parameters<typeof client.auth.obtain.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthObtainIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthRefreshIndexMutationKey() {
  return ['auth', '/auth/refresh/', 'POST'] as const
}

export function getPostAuthRefreshIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.refresh.post>[0]
      options?: Parameters<typeof client.auth.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthRefreshIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthRefreshIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.refresh.post>[0]
          options?: Parameters<typeof client.auth.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthRefreshIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthRevokeIndexMutationKey() {
  return ['auth', '/auth/revoke/', 'POST'] as const
}

export function getPostAuthRevokeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.revoke.post>[0]
      options?: Parameters<typeof client.auth.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthRevokeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthRevokeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.revoke.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.revoke.post>[0]
          options?: Parameters<typeof client.auth.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthRevokeIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthVerifyIndexMutationKey() {
  return ['auth', '/auth/verify/', 'POST'] as const
}

export function getPostAuthVerifyIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.verify.post>[0]
      options?: Parameters<typeof client.auth.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthVerifyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthVerifyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.verify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.verify.post>[0]
          options?: Parameters<typeof client.auth.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthVerifyIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingIndexQueryKey() {
  return ['billing', '/billing/'] as const
}

export function getBillingIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(options?: Parameters<typeof client.billing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingIndexQueryKey>
  >({
    queryKey: getBillingIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingIndex<
  TData = Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingIndex<
  TData = Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBillingIndexMutationKey() {
  return ['billing', '/billing/', 'PUT'] as const
}

export function getPutBillingIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing.put>[0]
      options?: Parameters<typeof client.billing.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillingIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBillingIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billing.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billing.put>[0]
          options?: Parameters<typeof client.billing.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBillingIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBillingIndexMutationKey() {
  return ['billing', '/billing/', 'PATCH'] as const
}

export function getPatchBillingIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing.patch>[0]
      options?: Parameters<typeof client.billing.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBillingIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBillingIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billing.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billing.patch>[0]
          options?: Parameters<typeof client.billing.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBillingIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBillingActionsIndexMutationKey() {
  return ['billing', '/billing/actions/', 'POST'] as const
}

export function getPostBillingActionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing.actions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing.actions.post>[0]
      options?: Parameters<typeof client.billing.actions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingActionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingActionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billing.actions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billing.actions.post>[0]
          options?: Parameters<typeof client.billing.actions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingActionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBillingEstimateIndexMutationKey() {
  return ['billing', '/billing/estimate/', 'POST'] as const
}

export function getPostBillingEstimateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing.estimate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing.estimate.post>[0]
      options?: Parameters<typeof client.billing.estimate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingEstimateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.estimate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingEstimateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billing.estimate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billing.estimate.post>[0]
          options?: Parameters<typeof client.billing.estimate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingEstimateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBillingSubscribeIndexMutationKey() {
  return ['billing', '/billing/subscribe/', 'POST'] as const
}

export function getPostBillingSubscribeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing.subscribe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing.subscribe.post>[0]
      options?: Parameters<typeof client.billing.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingSubscribeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingSubscribeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billing.subscribe.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billing.subscribe.post>[0]
          options?: Parameters<typeof client.billing.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingSubscribeIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCheckIndexMutationKey() {
  return ['check', '/check/', 'POST'] as const
}

export function getPostCheckIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.check.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.check.post>[0]
      options?: Parameters<typeof client.check.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.check.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.check.post>[0]
          options?: Parameters<typeof client.check.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEnterpriseAuthObtainIndexMutationKey() {
  return ['enterprise', '/enterprise/auth/obtain/', 'POST'] as const
}

export function getPostEnterpriseAuthObtainIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.obtain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.obtain.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.enterprise.auth.obtain.post>[0]
      options?: Parameters<typeof client.enterprise.auth.obtain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnterpriseAuthObtainIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprise.auth.obtain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnterpriseAuthObtainIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.obtain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.enterprise.auth.obtain.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.enterprise.auth.obtain.post>[0]
          options?: Parameters<typeof client.enterprise.auth.obtain.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnterpriseAuthObtainIndexMutationOptions<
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

export function getPostEnterpriseAuthRefreshIndexMutationKey() {
  return ['enterprise', '/enterprise/auth/refresh/', 'POST'] as const
}

export function getPostEnterpriseAuthRefreshIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.enterprise.auth.refresh.post>[0]
      options?: Parameters<typeof client.enterprise.auth.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnterpriseAuthRefreshIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprise.auth.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnterpriseAuthRefreshIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.enterprise.auth.refresh.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.enterprise.auth.refresh.post>[0]
          options?: Parameters<typeof client.enterprise.auth.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnterpriseAuthRefreshIndexMutationOptions<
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

export function getPostEnterpriseAuthRevokeIndexMutationKey() {
  return ['enterprise', '/enterprise/auth/revoke/', 'POST'] as const
}

export function getPostEnterpriseAuthRevokeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.revoke.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.enterprise.auth.revoke.post>[0]
      options?: Parameters<typeof client.enterprise.auth.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnterpriseAuthRevokeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprise.auth.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnterpriseAuthRevokeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.enterprise.auth.revoke.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.enterprise.auth.revoke.post>[0]
          options?: Parameters<typeof client.enterprise.auth.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnterpriseAuthRevokeIndexMutationOptions<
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

export function getPostEnterpriseAuthVerifyIndexMutationKey() {
  return ['enterprise', '/enterprise/auth/verify/', 'POST'] as const
}

export function getPostEnterpriseAuthVerifyIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.verify.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.enterprise.auth.verify.post>[0]
      options?: Parameters<typeof client.enterprise.auth.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnterpriseAuthVerifyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enterprise.auth.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnterpriseAuthVerifyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.enterprise.auth.verify.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.enterprise.auth.verify.post>[0]
          options?: Parameters<typeof client.enterprise.auth.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnterpriseAuthVerifyIndexMutationOptions<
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

export function getEventsIndexQueryKey() {
  return ['events', '/events/'] as const
}

export function getEventsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIndexQueryKey>
  >({
    queryKey: getEventsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsIdIndexQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{id}/', params] as const
}

export function getEventsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIdIndexQueryKey>
  >({
    queryKey: getEventsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFrameworksIndexQueryKey(options?: Parameters<typeof client.frameworks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['frameworks', '/frameworks/', keyArgs] as const
}

export function getFrameworksIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.frameworks.get>>['error'], null>,
>(options?: Parameters<typeof client.frameworks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFrameworksIndexQueryKey>
  >({
    queryKey: getFrameworksIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.frameworks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFrameworksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.frameworks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFrameworksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.frameworks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFrameworksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFrameworksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.frameworks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFrameworksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.frameworks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFrameworksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFrameworksIdIndexQueryKey(params: Parameters<typeof client.frameworks>[0]) {
  return ['frameworks', '/frameworks/{id}/', params] as const
}

export function getFrameworksIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.frameworks>[0],
  options?: Parameters<ReturnType<typeof client.frameworks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFrameworksIdIndexQueryKey>
  >({
    queryKey: getFrameworksIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .frameworks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFrameworksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.frameworks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFrameworksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.frameworks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFrameworksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFrameworksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.frameworks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFrameworksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.frameworks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFrameworksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIntegrationsIndexQueryKey() {
  return ['integrations', '/integrations/'] as const
}

export function getIntegrationsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsIndexQueryKey>
  >({
    queryKey: getIntegrationsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIntegrationsJiraCloudProjectsIndexQueryKey() {
  return ['integrations', '/integrations/jira-cloud/projects/'] as const
}

export function getIntegrationsJiraCloudProjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.integrations)['jira-cloud']['projects']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsJiraCloudProjectsIndexQueryKey>
  >({
    queryKey: getIntegrationsJiraCloudProjectsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-cloud'].projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraCloudProjectsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraCloudProjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.integrations)['jira-cloud']['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraCloudProjectsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraCloudProjectsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraCloudProjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.integrations)['jira-cloud']['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraCloudProjectsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryKey(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
) {
  return [
    'integrations',
    '/integrations/jira-cloud/projects/{project_id}/issue_types/',
    params,
  ] as const
}

export function getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  options?: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryKey>
  >({
    queryKey: getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-cloud']
        .projects(params)
        .issue_types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraCloudProjectsProjectIdIssueTypesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.integrations)['jira-cloud']['projects']
              >['issue_types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraCloudProjectsProjectIdIssueTypesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.integrations)['jira-cloud']['projects']
              >['issue_types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    params,
    params2,
  ] as const
}

export function getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
    >['priorities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
          >['priorities']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey
    >
  >({
    queryKey: getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-cloud']
        .projects(params)
        .issue_types(params2)
        .priorities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
              >['priorities']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
              >['priorities']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/status/',
    params,
    params2,
  ] as const
}

export function getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey
    >
  >({
    queryKey: getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-cloud']
        .projects(params)
        .issue_types(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsJiraServerProjectsIndexQueryKey() {
  return ['integrations', '/integrations/jira-server/projects/'] as const
}

export function getIntegrationsJiraServerProjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.integrations)['jira-server']['projects']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsJiraServerProjectsIndexQueryKey>
  >({
    queryKey: getIntegrationsJiraServerProjectsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-server'].projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraServerProjectsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraServerProjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.integrations)['jira-server']['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraServerProjectsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraServerProjectsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraServerProjectsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.integrations)['jira-server']['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraServerProjectsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryKey(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
) {
  return [
    'integrations',
    '/integrations/jira-server/projects/{project_id}/issue_types/',
    params,
  ] as const
}

export function getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  options?: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryKey>
  >({
    queryKey: getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-server']
        .projects(params)
        .issue_types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraServerProjectsProjectIdIssueTypesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.integrations)['jira-server']['projects']
              >['issue_types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraServerProjectsProjectIdIssueTypesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.integrations)['jira-server']['projects']
              >['issue_types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    params,
    params2,
  ] as const
}

export function getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
    >['priorities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
          >['priorities']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey
    >
  >({
    queryKey:
      getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-server']
        .projects(params)
        .issue_types(params2)
        .priorities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
              >['priorities']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
              >['priorities']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/status/',
    params,
    params2,
  ] as const
}

export function getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey
    >
  >({
    queryKey: getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations['jira-server']
        .projects(params)
        .issue_types(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKeysIndexQueryKey(options?: Parameters<typeof client.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/', keyArgs] as const
}

export function getKeysIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysIndexQueryKey>
  >({
    queryKey: getKeysIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeysIndex<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysIndex<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKeysIndexMutationKey() {
  return ['keys', '/keys/', 'POST'] as const
}

export function getPostKeysIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.keys.post>[0]
      options?: Parameters<typeof client.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeysIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.keys.post>[0]
          options?: Parameters<typeof client.keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysIdIndexQueryKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{id}/', params] as const
}

export function getKeysIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysIdIndexQueryKey>
  >({
    queryKey: getKeysIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteKeysIdIndexMutationKey() {
  return ['keys', '/keys/{id}/', 'DELETE'] as const
}

export function getDeleteKeysIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeysIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeysIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeysIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelsIndexQueryKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/', keyArgs] as const
}

export function getLabelsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsIndexQueryKey>
  >({
    queryKey: getLabelsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLabelsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLabelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLabelsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLabelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLabelsIndexMutationKey() {
  return ['labels', '/labels/', 'POST'] as const
}

export function getPostLabelsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.labels.post>[0]
      options?: Parameters<typeof client.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabelsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLabelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.labels.post>[0]
          options?: Parameters<typeof client.labels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLabelsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelsIdIndexQueryKey(params: Parameters<typeof client.labels>[0]) {
  return ['labels', '/labels/{id}/', params] as const
}

export function getLabelsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsIdIndexQueryKey>
  >({
    queryKey: getLabelsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .labels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLabelsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLabelsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLabelsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLabelsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutLabelsIdIndexMutationKey() {
  return ['labels', '/labels/{id}/', 'PUT'] as const
}

export function getPutLabelsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.labels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.labels>['put']>[0]
          options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLabelsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLabelsIdIndexMutationKey() {
  return ['labels', '/labels/{id}/', 'DELETE'] as const
}

export function getDeleteLabelsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLabelsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchLabelsIdIndexMutationKey() {
  return ['labels', '/labels/{id}/', 'PATCH'] as const
}

export function getPatchLabelsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLabelsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLabelsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlansIndexQueryKey() {
  return ['plans', '/plans/'] as const
}

export function getPlansIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlansIndexQueryKey>
  >({
    queryKey: getPlansIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProfileIndexQueryKey(options?: Parameters<typeof client.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile/', keyArgs] as const
}

export function getProfileIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfileIndexQueryKey>
  >({
    queryKey: getProfileIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProfileIndex<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProfileIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProfileIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProfileIndex<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProfileIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProfileIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProfileChangePasswordIndexMutationKey() {
  return ['profile', '/profile/change_password/', 'POST'] as const
}

export function getPostProfileChangePasswordIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.change_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.profile.change_password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.profile.change_password.post>[0]
      options?: Parameters<typeof client.profile.change_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfileChangePasswordIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profile.change_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfileChangePasswordIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.change_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.profile.change_password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.profile.change_password.post>[0]
          options?: Parameters<typeof client.profile.change_password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProfileChangePasswordIndexMutationOptions<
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

export function getPostResetIndexMutationKey() {
  return ['reset', '/reset/', 'POST'] as const
}

export function getPostResetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reset.post>[0]
      options?: Parameters<typeof client.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reset.post>[0]
          options?: Parameters<typeof client.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResetIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSetpasswordIndexMutationKey() {
  return ['setpassword', '/setpassword/', 'POST'] as const
}

export function getPostSetpasswordIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setpassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setpassword.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setpassword.post>[0]
      options?: Parameters<typeof client.setpassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetpasswordIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setpassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetpasswordIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.setpassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.setpassword.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.setpassword.post>[0]
          options?: Parameters<typeof client.setpassword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSetpasswordIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTargetActionsIndexMutationKey() {
  return ['target-actions', '/target-actions/', 'POST'] as const
}

export function getPostTargetActionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['target-actions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['target-actions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['target-actions']['post']>[0]
      options?: Parameters<(typeof client)['target-actions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetActionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['target-actions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetActionsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['target-actions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['target-actions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['target-actions']['post']>[0]
          options?: Parameters<(typeof client)['target-actions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetActionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTargetsIndexQueryKey(options?: Parameters<typeof client.targets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/', keyArgs] as const
}

export function getTargetsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(options?: Parameters<typeof client.targets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsIndexQueryKey>
  >({
    queryKey: getTargetsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTargetsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTargetsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTargetsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTargetsIndexMutationKey() {
  return ['targets', '/targets/', 'POST'] as const
}

export function getPostTargetsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.targets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.targets.post>[0]
      options?: Parameters<typeof client.targets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.targets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.targets.post>[0]
          options?: Parameters<typeof client.targets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTargetsActivateIndexMutationKey() {
  return ['targets', '/targets/activate/', 'POST'] as const
}

export function getPostTargetsActivateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.targets.activate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.targets.activate.post>[0]
      options?: Parameters<typeof client.targets.activate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsActivateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsActivateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.targets.activate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.targets.activate.post>[0]
          options?: Parameters<typeof client.targets.activate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsActivateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTargetsAllAverageFixTimeIndexQueryKey() {
  return ['targets', '/targets/all/average_fix_time/'] as const
}

export function getTargetsAllAverageFixTimeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.targets.all.average_fix_time.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllAverageFixTimeIndexQueryKey>
  >({
    queryKey: getTargetsAllAverageFixTimeIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.average_fix_time.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllAverageFixTimeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllAverageFixTimeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.average_fix_time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsAllAverageFixTimeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsAllAverageFixTimeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllAverageFixTimeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.average_fix_time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsAllAverageFixTimeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsAllNeedsAttentionPieIndexQueryKey() {
  return ['targets', '/targets/all/needs_attention_pie/'] as const
}

export function getTargetsAllNeedsAttentionPieIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.targets.all.needs_attention_pie.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllNeedsAttentionPieIndexQueryKey>
  >({
    queryKey: getTargetsAllNeedsAttentionPieIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.needs_attention_pie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllNeedsAttentionPieIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllNeedsAttentionPieIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.needs_attention_pie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsAllNeedsAttentionPieIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsAllNeedsAttentionPieIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllNeedsAttentionPieIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.needs_attention_pie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsAllNeedsAttentionPieIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsAllNeedsAttentionTopIndexQueryKey() {
  return ['targets', '/targets/all/needs_attention_top/'] as const
}

export function getTargetsAllNeedsAttentionTopIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.targets.all.needs_attention_top.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllNeedsAttentionTopIndexQueryKey>
  >({
    queryKey: getTargetsAllNeedsAttentionTopIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.needs_attention_top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllNeedsAttentionTopIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllNeedsAttentionTopIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.needs_attention_top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsAllNeedsAttentionTopIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsAllNeedsAttentionTopIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllNeedsAttentionTopIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.needs_attention_top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsAllNeedsAttentionTopIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsAllRiskTrendIndexQueryKey() {
  return ['targets', '/targets/all/risk_trend/'] as const
}

export function getTargetsAllRiskTrendIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>['error'], null>,
>(options?: Parameters<typeof client.targets.all.risk_trend.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllRiskTrendIndexQueryKey>
  >({
    queryKey: getTargetsAllRiskTrendIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.risk_trend.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllRiskTrendIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllRiskTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.risk_trend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTargetsAllRiskTrendIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTargetsAllRiskTrendIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllRiskTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.risk_trend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTargetsAllRiskTrendIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTargetsAllScansIndexQueryKey(
  options?: Parameters<typeof client.targets.all.scans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/all/scans/', keyArgs] as const
}

export function getTargetsAllScansIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.scans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.scans.get>>['error'], null>,
>(options?: Parameters<typeof client.targets.all.scans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targets.all.scans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllScansIndexQueryKey>
  >({
    queryKey: getTargetsAllScansIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.scans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllScansIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.scans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.scans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.targets.all.scans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllScansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.scans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTargetsAllScansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTargetsAllScansIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.scans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.scans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.targets.all.scans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllScansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.scans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTargetsAllScansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTargetsAllScheduledscansExpandedIndexQueryKey(
  options?: Parameters<typeof client.targets.all.scheduledscans.expanded.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/all/scheduledscans/expanded/', keyArgs] as const
}

export function getTargetsAllScheduledscansExpandedIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.targets.all.scheduledscans.expanded.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllScheduledscansExpandedIndexQueryKey>
  >({
    queryKey: getTargetsAllScheduledscansExpandedIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.scheduledscans.expanded.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllScheduledscansExpandedIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllScheduledscansExpandedIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.scheduledscans.expanded.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsAllScheduledscansExpandedIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsAllScheduledscansExpandedIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllScheduledscansExpandedIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.scheduledscans.expanded.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsAllScheduledscansExpandedIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsAllSeverityTrendIndexQueryKey() {
  return ['targets', '/targets/all/severity_trend/'] as const
}

export function getTargetsAllSeverityTrendIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.targets.all.severity_trend.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllSeverityTrendIndexQueryKey>
  >({
    queryKey: getTargetsAllSeverityTrendIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.severity_trend.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllSeverityTrendIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllSeverityTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.severity_trend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsAllSeverityTrendIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsAllSeverityTrendIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllSeverityTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.severity_trend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsAllSeverityTrendIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsAllTopVulnsIndexQueryKey() {
  return ['targets', '/targets/all/top_vulns/'] as const
}

export function getTargetsAllTopVulnsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>['error'], null>,
>(options?: Parameters<typeof client.targets.all.top_vulns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsAllTopVulnsIndexQueryKey>
  >({
    queryKey: getTargetsAllTopVulnsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.all.top_vulns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsAllTopVulnsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllTopVulnsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.top_vulns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTargetsAllTopVulnsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTargetsAllTopVulnsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsAllTopVulnsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.all.top_vulns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTargetsAllTopVulnsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTargetsArchiveIndexMutationKey() {
  return ['targets', '/targets/archive/', 'POST'] as const
}

export function getPostTargetsArchiveIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.archive.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.targets.archive.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.targets.archive.post>[0]
      options?: Parameters<typeof client.targets.archive.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsArchiveIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsArchiveIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.archive.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.targets.archive.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.targets.archive.post>[0]
          options?: Parameters<typeof client.targets.archive.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsArchiveIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTargetsArchivedIndexMutationKey() {
  return ['targets', '/targets/archived/', 'POST'] as const
}

export function getPostTargetsArchivedIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.archived.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.targets.archived.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.targets.archived.post>[0]
      options?: Parameters<typeof client.targets.archived.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsArchivedIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets.archived.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsArchivedIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.archived.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.targets.archived.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.targets.archived.post>[0]
          options?: Parameters<typeof client.targets.archived.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsArchivedIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTargetsIdIndexQueryKey(params: Parameters<typeof client.targets>[0]) {
  return ['targets', '/targets/{id}/', params] as const
}

export function getTargetsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsIdIndexQueryKey>
  >({
    queryKey: getTargetsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTargetsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTargetsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTargetsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTargetsIdIndexMutationKey() {
  return ['targets', '/targets/{id}/', 'PUT'] as const
}

export function getPutTargetsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.targets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTargetsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTargetsIdIndexMutationKey() {
  return ['targets', '/targets/{id}/', 'DELETE'] as const
}

export function getDeleteTargetsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.targets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTargetsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.targets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTargetsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTargetsIdIndexMutationKey() {
  return ['targets', '/targets/{id}/', 'PATCH'] as const
}

export function getPatchTargetsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTargetsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTargetsTargetIdAssetsIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/assets/', params, keyArgs] as const
}

export function getTargetsTargetIdAssetsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdAssetsIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdAssetsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdAssetsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdAssetsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdAssetsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdAssetsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdAssetsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdAssetsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdAssetsIndexMutationKey() {
  return ['targets', '/targets/{target_id}/assets/', 'POST'] as const
}

export function getPostTargetsTargetIdAssetsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['assets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdAssetsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdAssetsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['assets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['assets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsTargetIdAssetsIndexMutationOptions<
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

export function getTargetsTargetIdAssetsIdIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
) {
  return ['targets', '/targets/{target_id}/assets/{id}/', params, params2] as const
}

export function getTargetsTargetIdAssetsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdAssetsIdIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdAssetsIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .assets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdAssetsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdAssetsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdAssetsIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdAssetsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdAssetsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdAssetsIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdAssetsIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/', 'PUT'] as const
}

export function getPutTargetsTargetIdAssetsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdAssetsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).assets(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTargetsTargetIdAssetsIdIndexMutationOptions<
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

export function getDeleteTargetsTargetIdAssetsIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/', 'DELETE'] as const
}

export function getDeleteTargetsTargetIdAssetsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTargetsTargetIdAssetsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).assets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTargetsTargetIdAssetsIdIndexMutationOptions<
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

export function getPatchTargetsTargetIdAssetsIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdAssetsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdAssetsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).assets(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTargetsTargetIdAssetsIdIndexMutationOptions<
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

export function getPostTargetsTargetIdAssetsIdVerifyIndexMutationKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/verify/', 'POST'] as const
}

export function getPostTargetsTargetIdAssetsIdVerifyIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdAssetsIdVerifyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .assets(params2)
        .verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdAssetsIdVerifyIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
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
  const mutationDefaults = getPostTargetsTargetIdAssetsIdVerifyIndexMutationOptions<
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

export function getTargetsTargetIdAverageFixTimeIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/average_fix_time/', params] as const
}

export function getTargetsTargetIdAverageFixTimeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['average_fix_time']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdAverageFixTimeIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdAverageFixTimeIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .average_fix_time.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdAverageFixTimeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdAverageFixTimeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['average_fix_time']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdAverageFixTimeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdAverageFixTimeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdAverageFixTimeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['average_fix_time']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdAverageFixTimeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdEventsIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/events/', params] as const
}

export function getTargetsTargetIdEventsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdEventsIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdEventsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdEventsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdEventsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdEventsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdEventsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdEventsIdIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['events']>[0],
) {
  return ['targets', '/targets/{target_id}/events/{id}/', params, params2] as const
}

export function getTargetsTargetIdEventsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['events']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdEventsIdIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdEventsIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .events(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdEventsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdEventsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdEventsIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdEventsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdEventsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['events']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdEventsIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdFindingsIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['findings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/findings/', params, keyArgs] as const
}

export function getTargetsTargetIdFindingsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['findings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdFindingsIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdFindingsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .findings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdFindingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['findings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdFindingsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdFindingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['findings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdFindingsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdFindingsBulkReportIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/bulk/report/', 'POST'] as const
}

export function getPostTargetsTargetIdFindingsBulkReportIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.targets>['findings']['bulk']['report']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdFindingsBulkReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).findings.bulk.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdFindingsBulkReportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.targets>['findings']['bulk']['report']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['findings']['bulk']['report']['post']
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
  const mutationDefaults = getPostTargetsTargetIdFindingsBulkReportIndexMutationOptions<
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

export function getPostTargetsTargetIdFindingsBulkRetestIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/bulk/retest/', 'POST'] as const
}

export function getPostTargetsTargetIdFindingsBulkRetestIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdFindingsBulkRetestIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).findings.bulk.retest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdFindingsBulkRetestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']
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
  const mutationDefaults = getPostTargetsTargetIdFindingsBulkRetestIndexMutationOptions<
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

export function getPatchTargetsTargetIdFindingsBulkUpdateIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/bulk/update/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdFindingsBulkUpdateIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdFindingsBulkUpdateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).findings.bulk.update.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdFindingsBulkUpdateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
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
  const mutationDefaults = getPatchTargetsTargetIdFindingsBulkUpdateIndexMutationOptions<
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

export function getTargetsTargetIdFindingsReportIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options: Parameters<ReturnType<typeof client.targets>['findings']['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/findings/report/', params, keyArgs] as const
}

export function getTargetsTargetIdFindingsReportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: Parameters<ReturnType<typeof client.targets>['findings']['report']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdFindingsReportIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdFindingsReportIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .findings.report.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdFindingsReportIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsReportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.targets>['findings']['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTargetsTargetIdFindingsReportIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdFindingsReportIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsReportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.targets>['findings']['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdFindingsReportIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdFindingsIdIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return ['targets', '/targets/{target_id}/findings/{id}/', params, params2] as const
}

export function getTargetsTargetIdFindingsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdFindingsIdIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdFindingsIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdFindingsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdFindingsIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdFindingsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdFindingsIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdFindingsIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/', 'PUT'] as const
}

export function getPutTargetsTargetIdFindingsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdFindingsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).findings(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdFindingsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTargetsTargetIdFindingsIdIndexMutationOptions<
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

export function getPatchTargetsTargetIdFindingsIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdFindingsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdFindingsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).findings(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdFindingsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['findings']>['patch']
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
  const mutationDefaults = getPatchTargetsTargetIdFindingsIdIndexMutationOptions<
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

export function getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
    params,
    params2,
  ] as const
}

export function getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.targets>['findings']>['integrations']['jira-cloud']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .integrations['jira-cloud'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['findings']>['integrations']['jira-cloud']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['findings']>['integrations']['jira-cloud']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/integrations/jira-cloud/', 'PUT'] as const
}

export function getPutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .integrations['jira-cloud'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['put']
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
  const mutationDefaults = getPutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationOptions<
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

export function getPatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationKey() {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
    'PATCH',
  ] as const
}

export function getPatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .integrations['jira-cloud'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['patch']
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
    getPatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexMutationOptions<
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

export function getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-server/',
    params,
    params2,
  ] as const
}

export function getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.targets>['findings']>['integrations']['jira-server']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .integrations['jira-server'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.targets>['findings']
      >['integrations']['jira-server']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.targets>['findings']
      >['integrations']['jira-server']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/integrations/jira-server/', 'PUT'] as const
}

export function getPutTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .integrations['jira-server'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['put']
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
    getPutTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationOptions<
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

export function getPatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationKey() {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-server/',
    'PATCH',
  ] as const
}

export function getPatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .integrations['jira-server'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['patch']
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
    getPatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexMutationOptions<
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

export function getTargetsTargetIdFindingsIdLogIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return ['targets', '/targets/{target_id}/findings/{id}/log/', params, params2] as const
}

export function getTargetsTargetIdFindingsIdLogIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdFindingsIdLogIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdFindingsIdLogIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdFindingsIdLogIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdFindingsIdLogIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdFindingsIdLogIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdFindingsIdLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdFindingsIdLogIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdFindingsIdRetestIndexMutationKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/retest/', 'POST'] as const
}

export function getPostTargetsTargetIdFindingsIdRetestIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdFindingsIdRetestIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .findings(params2)
        .retest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdFindingsIdRetestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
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
  const mutationDefaults = getPostTargetsTargetIdFindingsIdRetestIndexMutationOptions<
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

export function getTargetsTargetIdIntegrationsIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/', params] as const
}

export function getTargetsTargetIdIntegrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['integrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdIntegrationsIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdIntegrationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdIntegrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdIntegrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdIntegrationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdIntegrationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdIntegrationsJiraCloudIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/jira-cloud/', params] as const
}

export function getTargetsTargetIdIntegrationsJiraCloudIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdIntegrationsJiraCloudIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdIntegrationsJiraCloudIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .integrations['jira-cloud'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdIntegrationsJiraCloudIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsJiraCloudIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdIntegrationsJiraCloudIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdIntegrationsJiraCloudIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsJiraCloudIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdIntegrationsJiraCloudIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdIntegrationsJiraCloudIndexMutationKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-cloud/', 'PUT'] as const
}

export function getPutTargetsTargetIdIntegrationsJiraCloudIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdIntegrationsJiraCloudIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .integrations['jira-cloud'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']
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
  const mutationDefaults = getPutTargetsTargetIdIntegrationsJiraCloudIndexMutationOptions<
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

export function getPatchTargetsTargetIdIntegrationsJiraCloudIndexMutationKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-cloud/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdIntegrationsJiraCloudIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdIntegrationsJiraCloudIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .integrations['jira-cloud'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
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
  const mutationDefaults = getPatchTargetsTargetIdIntegrationsJiraCloudIndexMutationOptions<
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

export function getTargetsTargetIdIntegrationsJiraServerIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/jira-server/', params] as const
}

export function getTargetsTargetIdIntegrationsJiraServerIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdIntegrationsJiraServerIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdIntegrationsJiraServerIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .integrations['jira-server'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdIntegrationsJiraServerIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsJiraServerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdIntegrationsJiraServerIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdIntegrationsJiraServerIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsJiraServerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdIntegrationsJiraServerIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdIntegrationsJiraServerIndexMutationKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-server/', 'PUT'] as const
}

export function getPutTargetsTargetIdIntegrationsJiraServerIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.targets>['integrations']['jira-server']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdIntegrationsJiraServerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .integrations['jira-server'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-server']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-server']['put']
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
  const mutationDefaults = getPutTargetsTargetIdIntegrationsJiraServerIndexMutationOptions<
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

export function getPatchTargetsTargetIdIntegrationsJiraServerIndexMutationKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-server/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdIntegrationsJiraServerIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdIntegrationsJiraServerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .integrations['jira-server'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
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
  const mutationDefaults = getPatchTargetsTargetIdIntegrationsJiraServerIndexMutationOptions<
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

export function getTargetsTargetIdIntegrationsSlackIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/slack/', params] as const
}

export function getTargetsTargetIdIntegrationsSlackIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdIntegrationsSlackIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdIntegrationsSlackIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .integrations.slack.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdIntegrationsSlackIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsSlackIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdIntegrationsSlackIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdIntegrationsSlackIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdIntegrationsSlackIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdIntegrationsSlackIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdIntegrationsSlackIndexMutationKey() {
  return ['targets', '/targets/{target_id}/integrations/slack/', 'PUT'] as const
}

export function getPutTargetsTargetIdIntegrationsSlackIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdIntegrationsSlackIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).integrations.slack.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdIntegrationsSlackIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTargetsTargetIdIntegrationsSlackIndexMutationOptions<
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

export function getPatchTargetsTargetIdIntegrationsSlackIndexMutationKey() {
  return ['targets', '/targets/{target_id}/integrations/slack/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdIntegrationsSlackIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdIntegrationsSlackIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).integrations.slack.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdIntegrationsSlackIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.targets>['integrations']['slack']['patch']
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
  const mutationDefaults = getPatchTargetsTargetIdIntegrationsSlackIndexMutationOptions<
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

export function getTargetsTargetIdKeysIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/keys/', params, keyArgs] as const
}

export function getTargetsTargetIdKeysIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdKeysIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdKeysIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdKeysIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdKeysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdKeysIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdKeysIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdKeysIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdKeysIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdKeysIndexMutationKey() {
  return ['targets', '/targets/{target_id}/keys/', 'POST'] as const
}

export function getPostTargetsTargetIdKeysIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdKeysIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdKeysIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsTargetIdKeysIndexMutationOptions<TError, TOnMutateResult>(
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

export function getTargetsTargetIdKeysIdIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
) {
  return ['targets', '/targets/{target_id}/keys/{id}/', params, params2] as const
}

export function getTargetsTargetIdKeysIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdKeysIdIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdKeysIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .keys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdKeysIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdKeysIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdKeysIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdKeysIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdKeysIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdKeysIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTargetsTargetIdKeysIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/keys/{id}/', 'DELETE'] as const
}

export function getDeleteTargetsTargetIdKeysIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTargetsTargetIdKeysIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).keys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTargetsTargetIdKeysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTargetsTargetIdKeysIdIndexMutationOptions<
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

export function getTargetsTargetIdRiskTrendIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/risk_trend/', params] as const
}

export function getTargetsTargetIdRiskTrendIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['risk_trend']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdRiskTrendIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdRiskTrendIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .risk_trend.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdRiskTrendIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdRiskTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['risk_trend']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdRiskTrendIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdRiskTrendIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdRiskTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['risk_trend']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdRiskTrendIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdScanNowIndexMutationKey() {
  return ['targets', '/targets/{target_id}/scan_now/', 'POST'] as const
}

export function getPostTargetsTargetIdScanNowIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scan_now']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['scan_now']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdScanNowIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).scan_now.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdScanNowIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scan_now']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scan_now']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsTargetIdScanNowIndexMutationOptions<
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

export function getTargetsTargetIdScansIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scans/', params, keyArgs] as const
}

export function getTargetsTargetIdScansIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScansDatesIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/scans/dates/', params] as const
}

export function getTargetsTargetIdScansDatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scans']['dates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansDatesIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansDatesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans.dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansDatesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scans']['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansDatesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansDatesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scans']['dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansDatesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScansRetrievePageIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options: Parameters<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scans/retrieve_page/', params, keyArgs] as const
}

export function getTargetsTargetIdScansRetrievePageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: Parameters<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansRetrievePageIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansRetrievePageIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans.retrieve_page.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansRetrievePageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansRetrievePageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTargetsTargetIdScansRetrievePageIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansRetrievePageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansRetrievePageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansRetrievePageIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScansIdIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/', params, params2] as const
}

export function getTargetsTargetIdScansIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansIdIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdScansIdCancelIndexMutationKey() {
  return ['targets', '/targets/{target_id}/scans/{id}/cancel/', 'POST'] as const
}

export function getPostTargetsTargetIdScansIdCancelIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdScansIdCancelIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).scans(params2).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdScansIdCancelIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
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
  const mutationDefaults = getPostTargetsTargetIdScansIdCancelIndexMutationOptions<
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

export function getTargetsTargetIdScansIdEndpointsIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/endpoints/', params, params2] as const
}

export function getTargetsTargetIdScansIdEndpointsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansIdEndpointsIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansIdEndpointsIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans(params2)
        .endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansIdEndpointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdEndpointsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansIdEndpointsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansIdEndpointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdEndpointsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansIdEndpointsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScansIdReportIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/', params, params2] as const
}

export function getTargetsTargetIdScansIdReportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansIdReportIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansIdReportIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans(params2)
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansIdReportIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansIdReportIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansIdReportIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansIdReportIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScansIdReportDefaultIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/default/', params, params2] as const
}

export function getTargetsTargetIdScansIdReportDefaultIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansIdReportDefaultIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansIdReportDefaultIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans(params2)
        .report.default.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansIdReportDefaultIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportDefaultIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansIdReportDefaultIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansIdReportDefaultIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportDefaultIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansIdReportDefaultIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScansIdReportOwaspIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/owasp/', params, params2] as const
}

export function getTargetsTargetIdScansIdReportOwaspIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansIdReportOwaspIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansIdReportOwaspIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans(params2)
        .report.owasp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansIdReportOwaspIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportOwaspIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansIdReportOwaspIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansIdReportOwaspIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportOwaspIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansIdReportOwaspIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScansIdReportPciIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/pci/', params, params2] as const
}

export function getTargetsTargetIdScansIdReportPciIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScansIdReportPciIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScansIdReportPciIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scans(params2)
        .report.pci.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScansIdReportPciIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportPciIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScansIdReportPciIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScansIdReportPciIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScansIdReportPciIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScansIdReportPciIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScheduledscansIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scheduledscans/', params, keyArgs] as const
}

export function getTargetsTargetIdScheduledscansIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScheduledscansIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScheduledscansIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scheduledscans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScheduledscansIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScheduledscansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScheduledscansIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScheduledscansIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScheduledscansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScheduledscansIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdScheduledscansIndexMutationKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/', 'POST'] as const
}

export function getPostTargetsTargetIdScheduledscansIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdScheduledscansIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).scheduledscans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdScheduledscansIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsTargetIdScheduledscansIndexMutationOptions<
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

export function getTargetsTargetIdScheduledscansExpandedIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scheduledscans/expanded/', params, keyArgs] as const
}

export function getTargetsTargetIdScheduledscansExpandedIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScheduledscansExpandedIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScheduledscansExpandedIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scheduledscans.expanded.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScheduledscansExpandedIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScheduledscansExpandedIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScheduledscansExpandedIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScheduledscansExpandedIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScheduledscansExpandedIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScheduledscansExpandedIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdScheduledscansIdIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
) {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', params, params2] as const
}

export function getTargetsTargetIdScheduledscansIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdScheduledscansIdIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdScheduledscansIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .scheduledscans(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdScheduledscansIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScheduledscansIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdScheduledscansIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdScheduledscansIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdScheduledscansIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdScheduledscansIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdScheduledscansIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', 'PUT'] as const
}

export function getPutTargetsTargetIdScheduledscansIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdScheduledscansIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .scheduledscans(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']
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
  const mutationDefaults = getPutTargetsTargetIdScheduledscansIdIndexMutationOptions<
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

export function getDeleteTargetsTargetIdScheduledscansIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', 'DELETE'] as const
}

export function getDeleteTargetsTargetIdScheduledscansIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTargetsTargetIdScheduledscansIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .scheduledscans(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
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
  const mutationDefaults = getDeleteTargetsTargetIdScheduledscansIdIndexMutationOptions<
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

export function getPatchTargetsTargetIdScheduledscansIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdScheduledscansIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdScheduledscansIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .targets(params)
        .scheduledscans(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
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
  const mutationDefaults = getPatchTargetsTargetIdScheduledscansIdIndexMutationOptions<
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

export function getTargetsTargetIdSeverityTrendIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/severity_trend/', params] as const
}

export function getTargetsTargetIdSeverityTrendIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['severity_trend']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdSeverityTrendIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdSeverityTrendIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .severity_trend.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdSeverityTrendIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdSeverityTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['severity_trend']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdSeverityTrendIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdSeverityTrendIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdSeverityTrendIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['severity_trend']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdSeverityTrendIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdSiteIndexQueryKey(params: Parameters<typeof client.targets>[0]) {
  return ['targets', '/targets/{target_id}/site/', params] as const
}

export function getTargetsTargetIdSiteIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['site']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdSiteIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdSiteIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .site.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdSiteIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdSiteIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['site']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdSiteIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdSiteIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdSiteIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['site']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdSiteIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdSiteIndexMutationKey() {
  return ['targets', '/targets/{target_id}/site/', 'PUT'] as const
}

export function getPutTargetsTargetIdSiteIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['site']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['site']['put']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['site']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdSiteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).site.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdSiteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['site']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['site']['put']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['site']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTargetsTargetIdSiteIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTargetsTargetIdSiteIndexMutationKey() {
  return ['targets', '/targets/{target_id}/site/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdSiteIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['site']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['site']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['site']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdSiteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).site.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdSiteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['site']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['site']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['site']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTargetsTargetIdSiteIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostTargetsTargetIdSiteVerifyIndexMutationKey() {
  return ['targets', '/targets/{target_id}/site/verify/', 'POST'] as const
}

export function getPostTargetsTargetIdSiteVerifyIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['site']['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdSiteVerifyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).site.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdSiteVerifyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['site']['verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsTargetIdSiteVerifyIndexMutationOptions<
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

export function getTargetsTargetIdTopVulnsIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/top_vulns/', params] as const
}

export function getTargetsTargetIdTopVulnsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['top_vulns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdTopVulnsIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdTopVulnsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .top_vulns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdTopVulnsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdTopVulnsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['top_vulns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdTopVulnsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdTopVulnsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdTopVulnsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['top_vulns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdTopVulnsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTargetsTargetIdWebhooksIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/webhooks/', params] as const
}

export function getTargetsTargetIdWebhooksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdWebhooksIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdWebhooksIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdWebhooksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdWebhooksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdWebhooksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdWebhooksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdWebhooksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.targets>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdWebhooksIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTargetsTargetIdWebhooksIndexMutationKey() {
  return ['targets', '/targets/{target_id}/webhooks/', 'POST'] as const
}

export function getPostTargetsTargetIdWebhooksIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.targets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetsTargetIdWebhooksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetsTargetIdWebhooksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetsTargetIdWebhooksIndexMutationOptions<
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

export function getTargetsTargetIdWebhooksIdIndexQueryKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
) {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', params, params2] as const
}

export function getTargetsTargetIdWebhooksIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsTargetIdWebhooksIdIndexQueryKey>
  >({
    queryKey: getTargetsTargetIdWebhooksIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .targets(params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTargetsTargetIdWebhooksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdWebhooksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTargetsTargetIdWebhooksIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTargetsTargetIdWebhooksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsTargetIdWebhooksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTargetsTargetIdWebhooksIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTargetsTargetIdWebhooksIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', 'PUT'] as const
}

export function getPutTargetsTargetIdWebhooksIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetsTargetIdWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).webhooks(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTargetsTargetIdWebhooksIdIndexMutationOptions<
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

export function getDeleteTargetsTargetIdWebhooksIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', 'DELETE'] as const
}

export function getDeleteTargetsTargetIdWebhooksIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTargetsTargetIdWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).webhooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']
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
  const mutationDefaults = getDeleteTargetsTargetIdWebhooksIdIndexMutationOptions<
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

export function getPatchTargetsTargetIdWebhooksIdIndexMutationKey() {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', 'PATCH'] as const
}

export function getPatchTargetsTargetIdWebhooksIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTargetsTargetIdWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.targets(params).webhooks(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']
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
  const mutationDefaults = getPatchTargetsTargetIdWebhooksIdIndexMutationOptions<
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

export function getUsersIndexQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/', keyArgs] as const
}

export function getUsersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIndexQueryKey>
  >({
    queryKey: getUsersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersIndexMutationKey() {
  return ['users', '/users/', 'POST'] as const
}

export function getPostUsersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdIndexQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/', params] as const
}

export function getUsersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdIndexQueryKey>
  >({
    queryKey: getUsersIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersIdIndexMutationKey() {
  return ['users', '/users/{id}/', 'PUT'] as const
}

export function getPutUsersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdIndexMutationKey() {
  return ['users', '/users/{id}/', 'DELETE'] as const
}

export function getDeleteUsersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersIdIndexMutationKey() {
  return ['users', '/users/{id}/', 'PATCH'] as const
}

export function getPatchUsersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVulnerabilityDefinitionsIndexQueryKey(
  options?: Parameters<typeof client.vulnerability_definitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vulnerability_definitions', '/vulnerability_definitions/', keyArgs] as const
}

export function getVulnerabilityDefinitionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vulnerability_definitions.get>>['error'], null>,
>(options?: Parameters<typeof client.vulnerability_definitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVulnerabilityDefinitionsIndexQueryKey>
  >({
    queryKey: getVulnerabilityDefinitionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vulnerability_definitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVulnerabilityDefinitionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vulnerability_definitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVulnerabilityDefinitionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vulnerability_definitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVulnerabilityDefinitionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVulnerabilityDefinitionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vulnerability_definitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVulnerabilityDefinitionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vulnerability_definitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVulnerabilityDefinitionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVulnerabilityDefinitionsIdIndexQueryKey(
  params: Parameters<typeof client.vulnerability_definitions>[0],
) {
  return ['vulnerability_definitions', '/vulnerability_definitions/{id}/', params] as const
}

export function getVulnerabilityDefinitionsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vulnerability_definitions>[0],
  options?: Parameters<ReturnType<typeof client.vulnerability_definitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVulnerabilityDefinitionsIdIndexQueryKey>
  >({
    queryKey: getVulnerabilityDefinitionsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vulnerability_definitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVulnerabilityDefinitionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vulnerability_definitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVulnerabilityDefinitionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vulnerability_definitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVulnerabilityDefinitionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVulnerabilityDefinitionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vulnerability_definitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVulnerabilityDefinitionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vulnerability_definitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVulnerabilityDefinitionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhooksIndexQueryKey() {
  return ['webhooks', '/webhooks/'] as const
}

export function getWebhooksIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIndexQueryKey>
  >({
    queryKey: getWebhooksIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksIndexMutationKey() {
  return ['webhooks', '/webhooks/', 'POST'] as const
}

export function getPostWebhooksIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksIdIndexQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{id}/', params] as const
}

export function getWebhooksIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdIndexQueryKey>
  >({
    queryKey: getWebhooksIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksIdIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/', 'PUT'] as const
}

export function getPutWebhooksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksIdIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/', 'DELETE'] as const
}

export function getDeleteWebhooksIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchWebhooksIdIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/', 'PATCH'] as const
}

export function getPatchWebhooksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebhooksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
